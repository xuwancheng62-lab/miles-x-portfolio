export const cases: Record<string, {stack: string[]; role: string[]; sections: string[][]; flow: string[]; repo?: string}> = {
  "course": {
    "stack": [
      "Python",
      "FastAPI",
      "LangGraph",
      "React",
      "PostgreSQL / pgvector",
      "Docker / GCP"
    ],
    "role": [
      "Responsible for requirements, roadmap and acceptance criteria; built the course ingestion and retrieval pipeline, Agent workflows and tool calls, and completed evaluation, automated testing and cloud deployment with AI-assisted development.",
      "负责需求分析与项目规划，搭建课程资料处理及检索流程，开发基于 LangGraph 的 Agent 工作流和工具调用，完成回答评测、自动化测试及云端部署。开发过程中使用 AI 辅助，并负责范围控制、阶段验收与结果审查。"
    ],
    "sections": [
      [
        "From course material to evidence",
        "从课程资料到可追溯的证据",
        "Course webpages are collected, synchronised and split into passages indexed in PostgreSQL/pgvector. Query normalisation and course-entity filters narrow the search; vector and full-text retrieval are combined with weighted RRF and cross-encoder reranking. Answers cite the evidence retrieved for the current request.",
        "搭建课程网页抓取与同步、内容切片及 PostgreSQL/pgvector 向量索引。通过查询规范化、课程实体范围过滤、向量与全文混合检索、加权 RRF 融合与 Cross-Encoder 重排序，为课程查询、作业查询与知识检索提供可追溯的来源证据。回答仅引用当前工具证据。"
      ],
      [
        "Workflows that can pause and resume",
        "可以暂停与恢复的学习流程",
        "LangGraph routes requests to Study, Quiz and Coach workflows. Quiz separates retrieval, question generation, waiting for answers and grading. Interrupt/resume and PostgreSQL checkpoints support recovery across requests; deterministic multiple-choice grading, submission IDs and database locks handle repeated submissions and concurrent updates.",
        "基于 LangGraph 设计 Study、Quiz、Coach 专项路由，封装课程查询、作业查询和知识检索工具。测验采用独立的检索、出题、等待作答与评分流程，通过 interrupt/resume 和 PostgreSQL 检查点支持跨请求恢复；使用确定性选择题评分、提交 ID 与数据库锁处理重复提交及并发更新。"
      ],
      [
        "Reliability beyond the conversation",
        "对话之外的可靠性",
        "A PostgreSQL queue, worker leases and step-level checkpoints support idempotent requests, cancellation, failure takeover and atomic result commits. Crash recovery and conversation-result deduplication were verified before Docker / Google Cloud deployment.",
        "基于 PostgreSQL 队列、Worker 租约及步骤级检查点，实现请求幂等、任务取消、故障接管和结果原子提交；验证崩溃恢复与会话结果去重，完成 Docker／Google Cloud 部署及请求级调用链日志。"
      ],
      [
        "Evaluate retrieval and answers separately",
        "把检索与回答分开评测",
        "In the historical 200-question stage evaluations, document-level Hit@1 moved from 51% to 85% and Hit@5 from 74% to 89.5%. A reviewed historical answer set had a weighted score of 90.25%. Evaluation scope: historical 200-question sets; document retrieval and weighted answer scores are measured separately.",
        "在项目初期与后续的 200 题阶段评测中，文档级 Hit@1 从 51% 提升至 85%，Hit@5 从 74% 提升至 89.5%。200 题历史回答经复核后的加权得分率为 90.25%。评测口径：历史阶段的 200 题测试集，分别统计文档检索命中率与回答加权得分率。"
      ]
    ],
    "flow": [
      "Course sources → Ingestion & indexing → Hybrid retrieval → Agent tools → Cited answers / Quiz",
      "课程资料 → 抓取与索引 → 混合检索 → Agent 工具调用 → 引用回答／测验"
    ]
  },
  "focus": {
    "stack": [
      "React",
      "TypeScript",
      "Supabase Auth",
      "PostgreSQL",
      "Cloudflare Workers"
    ],
    "repo": "https://github.com/xuwancheng62-lab/focus-time-management",
    "role": [
      "Responsible for requirements, user-flow design and frontend development; implemented authentication, cloud data synchronisation and user data isolation, developed the AI planning flow and server APIs, and configured Cloudflare Worker deployment.",
      "负责需求分析、用户流程设计及前端开发；实现账号登录、云端数据同步及用户数据隔离，开发 AI 计划助手与服务端 API，完成 Cloudflare Worker 部署配置。"
    ],
    "sections": [
      [
        "One workspace for planning and execution",
        "把计划与执行放在同一个工作空间",
        "Built for students and independent learners, Focus combines a four-quadrant task board, projects and subtasks, a seven-day deadline view, Gantt charts and daily review. React and TypeScript support the task, project and review interfaces.",
        "面向学生和自主学习者，支持四象限任务、项目与子任务规划、未来七天截止日期视图、甘特图及每日回顾，帮助用户统一管理任务、计划与执行进度。使用 React、TypeScript 实现任务、项目、甘特图和每日回顾等交互界面。"
      ],
      [
        "Account-backed personal work",
        "账号与个人数据",
        "Supabase Auth and PostgreSQL provide sign-in, cloud synchronisation and isolation between users. Server APIs authenticate AI requests, apply rate limits and validate results.",
        "基于 Supabase Auth 和 PostgreSQL 实现账号登录、云端数据同步及用户数据隔离。服务端 API 对 AI 请求进行身份验证、频率限制和结果校验。"
      ],
      [
        "Turn inputs into a reviewable plan",
        "从资料到待确认的任务计划",
        "The implemented planning flow connects a model through an OpenAI-compatible interface. It supports natural-language input, webpage extraction and OCR for images and PDFs, producing a task plan for user review.",
        "设计自然语言及资料提取到任务计划的流程，接入兼容 OpenAI 接口的模型，支持网页内容提取及图片、PDF 的 OCR 识别，生成经用户确认的任务计划。"
      ]
    ],
    "flow": [
      "Input → Extract & organise → Proposed tasks → User review → Apply plan → Timeline",
      "输入需求或资料 → 提取与整理 → 建议任务 → 用户确认 → 应用计划 → 时间线"
    ]
  },
  "holdout": {
    "stack": [
      "TypeScript",
      "Node.js / Hono",
      "SQLite",
      "Server-sent events",
      "Docker / Fly.io"
    ],
    "repo": "https://github.com/comp4020-agentic-coding-studio/comp4020-final-xuwancheng62-lab",
    "role": [
      "I set the product direction, reviewed screens and played the game, working with Claude Code and Codex on code, tests and documentation. My decisions shaped shelter presentation, story discovery, progression and the clarity of combat reports.",
      "负责产品方向、界面审查和实机体验，使用 Claude Code 与 Codex 辅助完成代码、测试和文档。围绕避难所呈现、线索叙事、成长路线和战斗报告的可读性持续调整设计。"
    ],
    "flow": [
      "Prepare at Shelter → Explore the World → Review Activity → Follow Journal clues → Unlock Collection stories",
      "避难所整备 → 世界探索 → 查看活动结果 → 追踪日志线索 → 解锁收藏故事"
    ],
    "sections": [
      [
        "A small-server architecture",
        "适合小型服务器的架构",
        "Node and Hono render pages on the server, with SQLite on a persistent Fly.io volume. Resource production and journeys are derived from saved timestamps when accessed, so progress does not depend on a continuously running browser or timer.",
        "使用 Node、Hono 在服务端渲染页面，SQLite 数据保存在 Fly.io 持久卷中。资源生产与旅程进度在访问时根据保存的时间戳计算，降低对持续运行的浏览器或计时器的依赖。"
      ],
      [
        "HTTP actions, live updates",
        "操作与实时更新分工",
        "Normal actions use HTTP forms; server-sent events deliver live changes. This keeps the action path simple while allowing friends, chat, expeditions and trading to update without a page refresh. The trade-off is maintaining the browser update code.",
        "普通操作通过 HTTP 表单提交，实时变化通过 SSE 推送。这样既保持操作路径简单，也能让好友、聊天、探索与交易状态无需刷新即可更新；代价是需要自行维护浏览器端的更新逻辑。"
      ],
      [
        "Protect the exchange",
        "让交易完整完成",
        "Multiplayer actions use database transactions. The commerce test source covers escrow, atomic acceptance, duplicate requests, insufficient funds, unauthorised acceptance and concurrent HTTP submissions. ",
        "多人操作使用数据库事务。交易测试源码覆盖托管、原子接受、重复请求、余额不足、越权接受和并发 HTTP 提交。"
      ],
      [
        "Playtesting changed the interface",
        "让实机体验推动改动",
        "The development record describes two fresh accounts, including a private window, used face to face to check friend requests, chat, a shared expedition and a trade. Updates appeared without refreshing; latency was not timed. Defeat feedback led to grouped combat reports. Newcomer comprehension and long-term balance remain open questions.",
        "开发记录保留了双账号面对面测试：其中一个使用隐私窗口，检查好友请求、聊天、共同探索与交易，无需刷新即可看到更新，但未计时测量延迟。失败后的阅读体验促成战斗报告按回合整理；新玩家理解程度与长期平衡性仍需进一步验证。"
      ]
    ]
  }
};
