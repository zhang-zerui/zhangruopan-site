# zhangruopan-site

张若磐的个人作品集网站：[www.zhangruopan.com](https://www.zhangruopan.com)（中英双语）。

## 结构

站点页面用静态 HTML，桌宠调用 Vercel 上的对话接口。

| 路径 | 内容 |
| --- | --- |
| `index.html` / `site.js` | 新版首页，3D 图形和案例详情（脚本必须单独成文件，安全设置会拦截内联脚本） |
| `junshi.html` / `junshi.js` | 互动聊天小样《军师，你还在吗？》 |
| `classic.html` | 旧版中英双语作品集，地址 /classic |
| `portfolio.css` / `portfolio.js` | 页面样式，以及路由、中英切换和四季店面的交互 |
| `support.js` / `resources.js` / `vendor/` | 聊天桌宠运行时（本地 React 18） |
| `demos/` | 四个履历项目的交互演示及独立原型（TypeScript 源码，编译产物是 `demos/interactive.js`） |
| `assets/` | 店面插画、插图资源、本地字体 |
| `media/` | 网站图标和桌宠动作图 |
| `zhangruopan-cv.pdf` | 可下载的简历，替换后要同步更新 `index.html` 里链接的 `?v=` 版本号 |

## 本地预览

```sh
python3 -m http.server 4173
```

然后打开 http://127.0.0.1:4173/

只有改了 `demos/` 下的 `.ts` / `.tsx` 源码，才需要重新编译：

```sh
npm --prefix demos install --ignore-scripts
npm --prefix demos run build
```

## 部署

推送到 `main` 后，Vercel 会自动部署到生产环境。`vercel.json` 里配置了不带 `.html` 后缀的网址和安全响应头。

## 内容口径

网站上的履历、数字和时间都以最新版简历（`zhangruopan-cv.pdf`）为准。首页、店内小票、关于、作品详情、交互演示、桌宠资料和备用回答同步维护。独立原型使用模拟数据，与履历项目分开。

## 桌宠对话（DeepSeek）

- 接口：`api/chat.js`（Vercel Serverless Function），前端桌宠 POST `/api/chat`，流式返回纯文本。
- 人设、边界和知识包在 `api/_knowledge.js`，关于本人的事实只写简历和网站上已确认的内容；更新简历后同步改这里。
- 需要在 Vercel 项目的环境变量里配置 `DEEPSEEK_API_KEY`（可选 `DEEPSEEK_MODEL`，默认 `deepseek-chat`）。没有配置或接口出错时，桌宠自动回退到内置回答。
- 只允许本站域名调用，按 IP 简单限流；不记录、不存储任何对话内容。
