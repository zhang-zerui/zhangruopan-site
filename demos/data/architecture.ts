namespace RuopanDemo {
  export type Words = [string, string];
  export type Language = 'zh' | 'en';
  export type Kind = 'source' | 'rule' | 'model' | 'human';
  export interface ArchNode { id: string; kind: Kind; label: Words; note: Words }
  export interface Graph { title: Words; rows: string[][]; edges: [string,string][]; nodes: ArchNode[] }
  export interface Study { id: string; title: Words; question: Words; action: Words; project: string; graphs: Graph[] }
  export const badge: Words = ['项目原理演示 · 模拟数据','Project walkthrough · synthetic data'];
  export const roles: Record<Kind, Words> = {
    source: ['数据来源','Source'], rule: ['确定性规则','Rule'], model: ['模型','Model'], human: ['人工','Human']
  };
  const n = (id: string, kind: Kind, zh: string, en: string, note: string, english: string): ArchNode =>
    ({id, kind, label:[zh,en], note:[note,english]});
  function graph(title: Words, nodes: ArchNode[], rows?: string[][], edges?: [string,string][]): Graph {
    return {title, nodes, rows: rows || nodes.map(node => [node.id]),
      edges: edges || nodes.slice(1).map((node,i) => [nodes[i].id,node.id])};
  }
  /** Standalone, deployed demos that live outside this page (opened in a new tab). */
  export interface LiveDemo { id: string; badge: Words; title: Words; question: Words; action: Words; href: string; source: Words; sourceHref: string }
  export const liveDemos: LiveDemo[] = [
    {id:'pnl', badge:['可运行原型 · 模拟数据','Working prototype · synthetic data'],
      title:['跨平台 SKU 利润体检','Cross-platform SKU profit check'],
      question:['Amazon 后台显示赚钱，合上 TikTok 达人佣金和退货后，这个 SKU 还赚吗？','Amazon says this SKU is profitable. After TikTok affiliate fees and returns, is it still?'],
      action:['打开在线看板','Open the live dashboard'], href:'https://sku.zhangruopan.top',
      source:['查看代码','View the code'], sourceHref:'https://github.com/zhang-zerui/ecom-agent-skills/tree/feat/sku-pnl-guard'}
  ];
  export const studies: Study[] = [
    {id:"aigc", project:"project-aigc", title:["多模态内容生产工作流", "Multimodal content workflow"],
      question:["切换商品图的审核结果，看看哪些区域需要重绘。", "Change the review result to see which parts need redrawing."],
      action:["试试局部重绘", "Try a local correction"], graphs:[graph(["从试稿到成图", "From draft to approved image"],[
        n("aigc0", "model", "FLUX 试稿", "FLUX drafts", "验证场景氛围", "Explore scenes and lighting."),
        n("aigc1", "human", "选定构图", "Selection", "美工挑选方案", "A designer picks a composition."),
        n("aigc2", "model", "Seedream 精修", "Refinement", "只精修选定稿", "Seedream refines the selection."),
        n("aigc3", "model", "核对商品参数", "Spec check", "模型核对颜色、接口和配件", "Check the color, ports and accessories."),
        n("aigc4", "model", "局部重绘", "Local edit", "有误时只修改对应区域", "Redraw only mismatched areas."),
        n("aigc5", "human", "人工核验", "Review", "美工和运营共同确认", "Design and operations review the result.")
      ])]},
    {id:"ads", project:"project-ads", title:["广告与库存决策 Agent 及 AI 应用平台", "Ad and inventory decision agent and AI application platform"],
      question:["投放回报很好，什么时候仍要拦住加预算建议？", "When should a budget increase be blocked despite strong returns?"],
      action:["切换三种库存与归因状态", "Compare three decision scenarios"], graphs:[graph(["从运营提问到库存核验", "From a question to a stock check"],[
        n("ads0", "model", "理解问题", "Interpret", "识别运营的分析意图", "Identify the operator’s question."),
        n("ads1", "rule", "校验权限", "Permissions", "按 ERP 权限校验工具调用", "Check ERP permissions for the tool."),
        n("ads2", "source", "固定取数", "Source data", "通过固定 SQL 和 API 取数", "Use fixed SQL queries and APIs."),
        n("ads3", "rule", "计算指标", "Calculate", "程序计算，关键数字可回查", "Code calculates traceable metrics."),
        n("ads4", "model", "分析与建议", "Analyze", "解释变化，拟定建议", "Explain changes and draft advice."),
        n("ads5", "rule", "核准库存", "Stock check", "库存未核准，拦截加投建议", "Block increases if stock is unverified.")
      ]),graph(['应用平台与评测','Platform and evaluation'],[
        n('tools','rule','Agent、Workflow 与 MCP 工具管理','Agents, workflows and MCP tools','统一管理应用和工具，按 ERP 权限核验工具调用。','Manage applications and tools centrally and check calls against ERP permissions.'),
        n('version','rule','版本管理与回归','Versions and regression','用同一组 ROAS 下降案例对比新旧版本。','Compare both versions on the same set of ROAS declines.'),
        n('trace','source','Trace / Span 分段定位','Trace and span inspection','依次检查取数、平台处理、模型执行和结果校验。','Inspect retrieval, platform processing, model execution and output checks.'),
        n('feedback','human','查看成本与反馈','Costs and feedback','结合 Token 成本监控和用户反馈查看版本表现。','Review version performance alongside token costs and user feedback.')
      ])]},
    {id:"character", project:"project-character", title:["AI 角色互动与语音包商业化", "AI character interaction and voice pack monetization"],
      question:["角色忘了约定，问题出在记忆召回还是人设约束？", "The character forgot a promise. Is it a retrieval problem or a persona problem?"],
      action:["对比三种角色回复", "Compare three replies"], graphs:[graph(["角色如何记住共同经历", "How a character recalls shared experiences"],[
        n("character0", "human", "设定角色", "Character card", "明确身份、口吻与关系", "Set identity, voice and relationship."),
        n("character1", "source", "写入记忆", "Memory store", "保存世界观、剧情与关系", "Store the world, plot and relationships."),
        n("character2", "source", "RAG 召回", "Retrieval", "根据当前对话查找相关记忆", "Retrieve memories relevant to this turn."),
        n("character3", "rule", "注入上下文", "Context", "把记忆和角色约束放入当轮上下文", "Combine memory and persona constraints."),
        n("character4", "model", "生成回复", "Response", "按角色口吻和知识边界作答", "Reply in character, within known facts."),
        n("character5", "human", "复盘出戏", "Review", "核对召回记录和人设约束", "Check retrieval and prompt constraints.")
      ]),graph(['语音包商业化','Voice packs'],[
        n('sku','human','语音包 SKU 设计','Voice pack SKUs','为角色语音包设计可供购买的商品单元。','Define the voice packs a user can buy.'),
        n('price','human','制定定价','Set prices','为语音包制定价格。此处不展示具体售价。','Set prices for each pack. Specific prices are not shown.'),
        n('buy','human','规划购买流程','Plan the purchase flow','梳理用户从选择语音包到完成购买的操作。','Map the steps from choosing a voice pack to completing the purchase.')
      ])]},
    {id:"story", project:"project-story", title:["剧情节奏控制与 AI 续写", "Story pacing and AI continuation"],
      question:["给同一段上文换一个节拍，下一段会怎么写？", "How does the same opening change when you choose a different beat?"],
      action:["切换五种剧情节奏", "Try all five story beats"], graphs:[graph(["创作者如何控制下一段", "How a writer directs the next paragraph"],[
        n("story0", "source", "已有剧情", "Story so far", "保留上文和人物关系", "Keep prior events and relationships."),
        n("story1", "human", "设定节奏", "Choose a beat", "选择铺垫、冲突、反转、高潮或留白", "Set up, build conflict, twist, peak or pause."),
        n("story2", "rule", "生成策略", "Generation policy", "模型路由、失败重试与降级", "Route the task and handle failures."),
        n("story3", "model", "结合上文续写", "Continuation", "按照设定的节奏续写", "Continue in context at the chosen pace.")
      ])]}
  ];
  // Extra prototypes illustrate concepts without attributing them to any employer.
  export const prototypes: Study[] = [
    {id:'rules', project:'demos', title:['ERP 对话式规则与 Dify 管控台','Conversational ERP rules & Dify controls'],
      question:['一句话催付款，怎样避免催到已经付清的单？','How do you prevent a reminder after the final payment clears?'],
      action:['试跑规则并核对原单','Dry-run a rule against its documents'],graphs:[
      graph(['NL2Rule 规则链路','NL2Rule pipeline'],[
        n('form','human','手动配置表单','Manual form','表单规定字段、运算符和接收人。自然语言入口与表单共用同一份结构。','The form defines fields, operators and recipients. Both entry paths use the same structure.'),
        n('prefill','model','一句话预填','Language prefill','模型只起草条件。不能新建字段、执行 SQL 或直接发出通知。','The model drafts conditions. It cannot invent fields, execute SQL or send a notification.'),
        n('dsl','rule','受控 JSON DSL 校验','Validate JSON DSL','只接受白名单事件、状态、时间条件和接收人。无法表达的指令留给人修改。','Validate events, states, time constraints and recipients against an allowlist. Ask for revision when a rule cannot be expressed.'),
        n('trial','rule','中文反译与试跑原单','Read-back & dry run','从结构化条件反译，列出命中单据和来源，供业务核对“且 / 或”及时间边界。','Render the rule back from its structure. Source previews expose AND / OR and time boundaries.'),
        n('confirm','human','人工确认落库','Human confirmation','只有人工确认才保存。修改草稿会使上一次试跑失效。','Only a person can confirm a rule. Editing the draft invalidates its previous trial.'),
        n('scan','rule','从库扫描 · 资金发前复核','Replica scan & primary check','定时从只读从库扫描。付款提醒发出前再查主库，期间已全额付款的单据跳过。','Scan a read replica on schedule. Recheck payment on the primary immediately before sending and skip settled bills.'),
        n('push','rule','按风险分级推送','Risk-based delivery','PMC 汇总可按周推送，付款催办采用更高检查频率。接收人仍由业务角色映射确定。','PMC summaries can run weekly. Payment rules check more frequently. Business roles determine recipients.'),
        n('monitor','rule','回执、重试与静默告警','Receipts, retries & silence','记录发送结果、失败重试和单条评价。有预期命中却持续为零时发监控告警。','Track receipts, retries and per-message feedback. Flag unexpected zero hits on a monitored run.')
      ],[['form','prefill'],['dsl'],['trial'],['confirm'],['scan'],['push'],['monitor']],
      [['form','dsl'],['prefill','dsl'],['dsl','trial'],['trial','confirm'],['confirm','scan'],['scan','push'],['push','monitor']]),
      graph(['Dify 管控台与权限','Dify control plane'],[
        n('org','source','飞书组织架构','Feishu organisation','用飞书组织架构识别成员和岗位。','Identify members and roles from the Feishu organisation.'),
        n('org-grants','rule','复用飞书组织权限','Reuse Feishu permissions','网关依据已有组织权限判断用户能否调用工具。','Use existing organisation permissions to decide which tools a user can call.'),
        n('auth','rule','统一鉴权网关','Shared access gateway','把身份、角色和额度交给网关核验。工作流调用也需同样授权。','The gateway checks identity, role and quota, including calls originating in a workflow.'),
        n('mcp','rule','MCP 过滤与审计','MCP filter & audit','按用户先过滤工具再允许调用，授权及回收都有记录。','Filter the tool list per user before invocation and audit grants and revocations.'),
        n('image','model','外部生图与费用托管','Image API & spend controls','示例 Nano Banana 先过额度检查，再提交轻量生图流程，费用记在网关。','A sample Nano Banana workflow checks quota before generation and attributes usage at the gateway.'),
        n('ops','human','运营问数端','Operations workspace','运营只能访问授权工具和业务结果。工作流配置保留在开发端。','Operators see approved tools and business results. Workflow configuration stays in the developer workspace.'),
        n('dev','human','开发配置端','Developer workspace','研发可以维护工作流、账户额度和工具配置，变更进入回归。','Developers maintain workflows, quotas and tools, then run regression checks.'),
        n('assert','rule','PRD 断言与 Mock 快照回归','Assertions & mock snapshots','用原问题核对工具可见性、拒绝原因与输出字段。一键回归使用固定模拟快照。','Replay a fixed mock snapshot against PRD assertions for tool visibility, denials and output fields.')
      ],[['org'],['org-grants'],['auth'],['mcp','image'],['ops','dev'],['assert']],
      [['org','org-grants'],['org-grants','auth'],['auth','mcp'],['auth','image'],['mcp','ops'],['image','ops'],['mcp','dev'],['image','dev'],['dev','assert']])]},
    {id:'support',project:'demos',title:['硬件客服与售后 Agent','Hardware support agent'],
      question:['买家突然要求退款时，正在进行的排障会怎样？','What happens when a refund request interrupts troubleshooting?'],
      action:['运行三段买家对话','Play three buyer conversations'],graphs:[graph(['售后消息链路','After-sales workflow'],[
        n('shops','source','Shopee Chat API · 分店授权','Shopee Chat API · per shop','多品牌多店铺各自持有 shop_id OAuth 授权和会话空间，避免串店查单和凭据混用。','Each shop has its own OAuth grant and conversation scope to avoid cross-shop lookups or credential reuse.'),
        n('redis','rule','Redis 防抖与令牌桶','Redis debounce & rate limit','同店同会话碎片等候 5–8 秒静默后合并。令牌桶限流时排队或交人工。','Combine fragments after 5–8 seconds of quiet per shop and thread. A rate-limited message queues or goes to staff.'),
        n('guard','rule','全局红线 · 随时打断','Global interrupt guard','每轮先检查退款、投诉和情绪升级。命中即打断已有工作流，人工决定退款。','Check refunds, complaints and escalation on every turn. A hit interrupts the current workflow and leaves the decision to staff.'),
        n('state','rule','Dify 状态化多轮排障','Dify stateful workflow','保存轮次、意图及已核机型。每次状态转移前重新经过红线守卫。','Carry the turn, intent and verified model forward. Recheck the guard before each transition.'),
        n('identify','model','订单反查 / VLM 锁机型','Order lookup / VLM identification','优先按本店订单锁机型。图像证据不足时保留未知并转人工，避免跨机型指导。','Prefer a shop-scoped order lookup. A weak image leaves the model unknown and transfers the case.'),
        n('orders','rule','固定 SQL / HTTP 查单','Fixed SQL / HTTP lookup','已入库走参数化模板，未入库走既有 HTTP 接口，失败后交人工。','Use fixed parameterised SQL for stored orders and the existing HTTP endpoint otherwise. Failed lookups go to staff.'),
        n('kb','source','问题 × 机型知识与术语','Issue × model & glossary','检索先限定问题和机型，出稿前再核对当地术语、图示和步骤。','Filter by issue and model, then check local terms, illustrations and instructions before release.'),
        n('reply','human','Copilot 草稿 / 标准自动回复','Copilot draft / standard reply','只有已验证的高频标准问题自动回复，证据不足或触发红线时仅供人工参考。','Verified routine questions may receive an automatic answer. Uncertain or sensitive cases produce a staff-only draft.')
      ],[['shops'],['redis'],['guard'],['state'],['identify'],['orders','kb'],['reply']],
      [['shops','redis'],['redis','guard'],['guard','state'],['state','identify'],['identify','orders'],['identify','kb'],['orders','reply'],['kb','reply']])]},
    {id:'documents',project:'demos',title:['多模态物流单据与人工复核','Multimodal freight document review'],
      question:['模型读错一位箱号，谁能在写入前发现？','How do you catch a one-digit container error before writing it back?'],
      action:['对照提单修正并放行','Reconcile a bill and release the write'],graphs:[graph(['单据解析与复核','Document review path'],[
        n('paper','source','多版式提单与托书','Bills & booking forms','印章、歪斜、跨页和不同客户的版式会改变字段位置，输入保留原图坐标。','Stamps, skew, page breaks and customer layouts move fields. Keep source coordinates.'),
        n('queue','rule','批量异步队列与印章弱化','Queue & stamp attenuation','异步拆票处理，弱化红蓝色印章通道只用于解析。复核仍显示带章原文。','Process documents asynchronously. Attenuate red and blue ink for parsing and retain the stamped source for review.'),
        n('parse','model','OCR / 版面与 VLM 分流','OCR / layout & regional VLM','常规区域走 OCR 与版面，遮挡和复杂字段走多模态；两路候选连同来源一起保留。','Use OCR and layout for regular areas, VLM for complex regions. Preserve both candidates with their sources.'),
        n('flags','rule','格式、双路冲突与红线标疑','Checks, conflicts & red flags','校验 ISO 箱号、件重尺加总。双路值不一致标红，目的港等业务红线即便一致仍须确认。','Check container digits and quantity, weight or volume totals. Flag route disagreements. Sensitive fields still require review.'),
        n('review','human','左图右表 · 人工复核门禁','Source-linked review gate','点字段定位原文。所有冲突须修正，红线字段逐一签认，才能进入写入步骤。','Select a field to locate its source. Resolve every conflict and individually confirm sensitive fields.'),
        n('write','rule','标准 Schema → 客户映射 → API','Standard schema → customer API','先输出通用物流结构，再按客户字段适配。演示只预览映射结果，不发送业务请求。','Normalise freight fields first, then map them to a customer schema. The demo previews the payload locally.')
      ])]}
  ];
}
