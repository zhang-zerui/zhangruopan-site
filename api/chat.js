// 桌宠对话接口：POST /api/chat  { question, history } → 流式纯文本回复
// 调用 DeepSeek（OpenAI 兼容接口）。密钥只从环境变量 DEEPSEEK_API_KEY 读取。
// 不记录、不存储任何对话内容。出错时返回非 200，前端会自动回退到内置回答。

const { SYSTEM_PROMPT } = require('./_knowledge');

const API_URL = 'https://api.deepseek.com/chat/completions';
const MODEL = process.env.DEEPSEEK_MODEL || 'deepseek-chat';
const MAX_QUESTION = 500;        // 单条问题最多字符数
const MAX_HISTORY_TURNS = 8;     // 只带最近 8 条历史
const MAX_HISTORY_CHARS = 1200;  // 每条历史最多字符数
const MAX_TOKENS = 700;          // 单次回复上限，控制成本
const TIMEOUT_MS = 25000;

// 只允许自己的网站调用，避免别的网站盗用接口额度
const ALLOWED_HOSTS = [/^(www\.)?zhangruopan\.com$/, /^zhangruopan-site[\w-]*\.vercel\.app$/, /^localhost$/, /^127\.0\.0\.1$/];

// 尽力而为的限流：每个实例内按 IP 计数（serverless 多实例下不是绝对限制）
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 20;
const hits = new Map();

function hostAllowed(req) {
  const source = req.headers.origin || req.headers.referer || '';
  try {
    const { hostname } = new URL(source);
    return ALLOWED_HOSTS.some((re) => re.test(hostname));
  } catch {
    return false;
  }
}

function rateLimited(req) {
  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown').split(',')[0].trim();
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > RATE_MAX;
}

function cleanHistory(history) {
  if (!Array.isArray(history)) return [];
  return history
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .slice(-MAX_HISTORY_TURNS)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_HISTORY_CHARS) }));
}

function readBody(req) {
  if (req.body && typeof req.body === 'object') return Promise.resolve(req.body);
  if (typeof req.body === 'string') {
    try { return Promise.resolve(JSON.parse(req.body)); } catch { return Promise.resolve({}); }
  }
  return new Promise((resolve) => {
    let raw = '';
    req.on('data', (chunk) => { raw += chunk; if (raw.length > 64 * 1024) req.destroy(); });
    req.on('end', () => { try { resolve(JSON.parse(raw || '{}')); } catch { resolve({}); } });
    req.on('error', () => resolve({}));
  });
}

function fail(res, status, error) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify({ error }));
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return fail(res, 405, 'Method not allowed');
  }
  if (!hostAllowed(req)) return fail(res, 403, 'Forbidden');
  if (rateLimited(req)) return fail(res, 429, 'Too many requests');

  const key = process.env.DEEPSEEK_API_KEY;
  if (!key) return fail(res, 503, 'Chat is not configured');

  const body = await readBody(req);
  const question = typeof body.question === 'string' ? body.question.trim() : '';
  if (!question) return fail(res, 400, 'Empty question');
  if (question.length > MAX_QUESTION) return fail(res, 413, 'Question too long');

  const messages = [
    { role: 'system', content: SYSTEM_PROMPT },
    ...cleanHistory(body.history),
    { role: 'user', content: question }
  ];

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  let upstream;
  try {
    upstream = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      body: JSON.stringify({ model: MODEL, messages, stream: true, temperature: 0.5, max_tokens: MAX_TOKENS }),
      signal: controller.signal
    });
  } catch (error) {
    clearTimeout(timer);
    console.error('deepseek request failed:', error.name);
    return fail(res, 502, 'Upstream unavailable');
  }
  if (!upstream.ok || !upstream.body) {
    clearTimeout(timer);
    console.error('deepseek status:', upstream.status);
    return fail(res, 502, 'Upstream error');
  }

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Accel-Buffering', 'no');

  // DeepSeek 返回 SSE：逐行解析 data: {...}，只把正文增量写给前端
  const reader = upstream.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  // 聊天框是纯文本：去掉模型偶尔输出的 Markdown 加粗「**」。结尾单个「*」先留着，和下一段拼起来再判断
  let carry = '';
  const emit = (text) => {
    let out = (carry + text).replace(/\*\*/g, '');
    carry = '';
    if (out.endsWith('*')) { carry = '*'; out = out.slice(0, -1); }
    if (out) res.write(out);
  };
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop();
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.startsWith('data:')) continue;
        const data = trimmed.slice(5).trim();
        if (data === '[DONE]') continue;
        try {
          const delta = JSON.parse(data).choices?.[0]?.delta?.content;
          if (delta) emit(delta);
        } catch { /* 跳过不完整的行 */ }
      }
    }
  } catch (error) {
    console.error('deepseek stream interrupted:', error.name);
  } finally {
    clearTimeout(timer);
    if (carry) res.write(carry);
    res.end();
  }
};
