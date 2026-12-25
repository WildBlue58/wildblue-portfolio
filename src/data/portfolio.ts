export type ProjectCategory = 'all' | 'ai-agent' | 'frontend' | 'fullstack'

export interface ProjectItem {
  id: string
  name: string
  cnName: string
  category: Exclude<ProjectCategory, 'all'>
  year: string
  tagline: string
  summary: string
  image: string
  imageAlt: string
  liveUrl?: string
  repoUrl?: string
  stars?: number
  statusLabel: string
  featured?: boolean
  stack: string[]
  highlights: string[]
  architectureNote: string
}

export interface InternshipMetric {
  value: string
  label: string
}

export interface InternshipModule {
  title: string
  detail: string
}

export interface InternshipItem {
  id: string
  company: string
  logo: string
  logoAlt: string
  department: string
  product: string
  role: string
  period: string
  city: string
  website?: string
  websiteLabel?: string
  scaleTag: string
  overview: string
  metrics: InternshipMetric[]
  modules: InternshipModule[]
  stack: string[]
  featured?: boolean
}

export const PROFILE = {
  handle: 'WildBlue',
  name: '王博扬',
  role: 'AI 应用全栈与前端交互工程师',
  location: '深圳 · 东华理工大学软件工程 2028 届（专业前 5%）',
  availability: '开放 2027 暑期 / 日常 AI 全栈实习',
  email: '2398205893@qq.com',
  githubUrl: 'https://github.com/WildBlue58',
  juejinUrl: 'https://juejin.cn/user/957053856400634',
  bioTokens: [
    '把',
    'AI 工作流、',
    '前端图形交互',
    '与',
    '高并发后端',
    '做成',
    '真正可恢复、',
    '可验收、',
    '可上手把玩',
    '的工程系统。',
  ],
  accentTokens: new Set(['AI 工作流、', '前端图形交互', '真正可恢复、', '可上手把玩']),
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'relayflow',
    name: 'RelayFlow',
    cnName: '可恢复 AI Agent 工作流编排平台',
    category: 'ai-agent',
    year: '2026.12',
    tagline: '基于 LangGraph + FastMCP + AG-UI 1.0 的可中断、可审批、可评测 DAG 编排台',
    summary:
      '面向线上排障与高危写操作场景打造的 Python 全栈 Agent 工作台。将中断审批门禁（HITL）与写工具执行物理分离，后端进程强杀重启后仍可从持久化 Checkpoint 与 Redis Streams 无缝续跑，并内置 20 条双轨消融评测。',
    image: '/shots/relayflow.webp',
    imageAlt: 'RelayFlow 高危写动作审批门禁与 DAG 工作流画布界面',
    repoUrl: 'https://github.com/WildBlue58',
    statusLabel: '旗舰原型 · 本地全链路验收',
    featured: true,
    stack: ['Python 3.12', 'FastAPI', 'LangGraph', 'FastMCP', 'AG-UI 1.0', 'React 19', 'React Flow', 'PostgreSQL'],
    highlights: [
      'PostgreSQL 唯一事实源 + Redis Streams 断线按 Last-Event-ID 毫秒补发',
      '审批门禁与写工具节点物理隔离，结合幂等键与 Dry-Run 影响面预览防止重复执行',
      '独立进程 FastMCP Server 实现参数白名单与越权硬拦截，支持审批后一键镜像 Undo',
      '内置 Baseline vs RelayFlow 消融评测面板，支持零 Key 的 Replay 确定性验收模式',
    ],
    architectureNote:
      'React Flow 画布直接订阅 AG-UI 1.0 标准事件流，节点状态、Token 消耗与审批载荷实时驱动界面，并支持任一历史节点 Time-Travel 分叉重跑。',
  },
  {
    id: 'greenly',
    name: 'Greenly',
    cnName: '小养 · 智能植物养护助手',
    category: 'ai-agent',
    year: '2025.08',
    tagline: '拍照识别 + 健康诊断 + 生长档案追踪的移动端优先 AI 养护应用',
    summary:
      '面向植物爱好者的全周期智能养护产品。融合多模态拍照识图诊断、实时 AI 问答助手、植物档案库、周期养护提醒与成就体系，在移动端与桌面端均保持流畅的触控体验。',
    image: '/shots/greenly.webp',
    imageAlt: 'Greenly 小养首页植物健康概览与底部导航界面',
    liveUrl: 'https://greenly-olive.vercel.app',
    repoUrl: 'https://github.com/WildBlue58/Greenly',
    stars: 12,
    statusLabel: '在线可访问',
    stack: ['React 18', 'TypeScript', 'Tailwind CSS', 'Multimodal AI', 'Vercel'],
    highlights: [
      'GitHub 获得 12 Stars，是早期原创项目中关注度最高的 AI 应用',
      '覆盖植物拍照识别、病症健康状态诊断与个性化养护任务日历',
      '完整移动优先交互结构：植物档案、生长记录、AI 聊天助手与成就反馈闭环',
    ],
    architectureNote:
      '采用状态分层与轻量化卡片仪表盘布局，将高频率的今日养护任务与 AI 问诊入口收敛在首屏两步操作内。',
  },
  {
    id: 'voiceforge',
    name: 'VoiceForge AI',
    cnName: '声铸 · 浏览器端离线语音合成工坊',
    category: 'ai-agent',
    year: '2025.10',
    tagline: '零后端依赖，在浏览器 Web Worker 中本地推理微软 SpeechT5 模型',
    summary:
      '将 Transformer.js 与量化 ONNX 语音模型直接搬进浏览器运行的端侧 AI 应用。无需上传文本到云端服务器，缓存模型后即可完全离线合成语音，同时保护隐私并消除推理服务成本。',
    image: '/shots/voiceforge.webp',
    imageAlt: 'VoiceForge AI 浏览器端量化 ONNX SpeechT5 模型加载界面',
    liveUrl: 'https://voice-forge-ai.vercel.app',
    repoUrl: 'https://github.com/WildBlue58/VoiceForge-AI',
    stars: 4,
    statusLabel: '在线可访问',
    stack: ['React 19', 'Vite 6', 'Tailwind CSS 4', 'Transformer.js', 'Web Worker', 'ONNX'],
    highlights: [
      '全端侧 AI 推理：加载 encoder / decoder / HiFi-GAN 量化 ONNX 权重，零服务端依赖',
      'Web Worker 隔离重计算，模型推理期间主线程仍维持 60 FPS 流畅交互',
      '单例模型管线复用策略显著压低重复初始化的内存占用，首次缓存后支持离线使用',
    ],
    architectureNote:
      '主线程仅负责分阶段加载进度条与音频波形回放，分词、声学模型与声码器全部封装在独立 Worker 通道中。',
  },
  {
    id: 'ragshuttle',
    name: 'RAGShuttle',
    cnName: '羽智 RAG · 羽毛球垂直领域知识问答',
    category: 'ai-agent',
    year: '2025.10',
    tagline: '从抓取清洗到 pgvector 1536 维检索与流式引用追溯的完整 RAG 链路',
    summary:
      '垂直领域知识库问答系统。打通网页抓取、清洗分块、OpenAI Embeddings 向量化、Supabase pgvector 自定义 RPC 余弦检索与 Vercel AI SDK 流式生成，所有回答严格附带上下文引用边界。',
    image: '/shots/ragshuttle.webp',
    imageAlt: 'RAGShuttle 羽智 RAG 极简问答首屏界面',
    liveUrl: 'https://rag-shuttle.vercel.app',
    repoUrl: 'https://github.com/WildBlue58/RAGShuttle',
    stars: 2,
    statusLabel: '在线可访问',
    stack: ['Next.js 15', 'React 19', 'Vercel AI SDK', 'Supabase pgvector', 'LangChain', 'Puppeteer'],
    highlights: [
      '基于 Supabase pgvector 编写自定义匹配 RPC，支持余弦相似度阈值与 Top-K 召回调控',
      '封装流式 Markdown 渲染与引用来源追溯，有效约束垂直规则问答的幻觉风险',
      '践行 OpenSpec 规范驱动开发，从数据入库到前端流式交互全栈闭环',
    ],
    architectureNote:
      '离线脚本负责 Puppeteer 抓取与分块入库，在线 Next.js Route Handler 执行向量查询、上下文拼装与流式 Token 输出。',
  },
  {
    id: 'weavedream',
    name: 'WeaveDream',
    cnName: '织梦 · JSON 驱动可视化低代码画布',
    category: 'frontend',
    year: '2025.11',
    tagline: '支持拖拽编排、组件树管理、属性实时配置与撤销重做的低代码编辑器',
    summary:
      '企业级可视化页面搭建引擎。以标准化 JSON Schema 描述整棵组件树，左侧物料库拖拽入画布，右侧动态属性面板联动修改，并内置历史栈（Undo/Redo）与即时预览模式。',
    image: '/shots/weavedream.webp',
    imageAlt: 'WeaveDream 织梦三栏低代码画布编辑器界面',
    liveUrl: 'https://weave-dream.vercel.app',
    repoUrl: 'https://github.com/WildBlue58/WeaveDream',
    stars: 1,
    statusLabel: '在线可访问',
    stack: ['TypeScript', 'React', 'JSON Schema', 'Drag & Drop', 'History Stack'],
    highlights: [
      '三栏 IDE 布局：物料组件库 + 网格标尺画布 + 实时属性检查器',
      '纯 JSON 数据驱动渲染，所有拖拽、嵌套与样式变更均可序列化存储与还原',
      '内置撤销 / 重做命令历史与一键预览切换，适合页面配置化与快速原型搭建',
    ],
    architectureNote:
      '编辑器画布与运行时预览共用同一套 Schema Renderer，确保所见即所得与低耦合扩展。',
  },
  {
    id: 'easyshop',
    name: 'EasyShop',
    cnName: '多端跨平台全栈电商系统',
    category: 'fullstack',
    year: '2025.08',
    tagline: 'Vue 3 + uni-app 一套代码覆盖小程序/H5/App，配 Express + MySQL 全链路后端',
    summary:
      '完整的前后端分离电商工程实践。覆盖 JWT 认证、商品浏览与搜索、购物车、下单结算、地址管理、收藏评价与通知链路，兼顾多端适配与清晰的模块化接口边界。',
    image: '/shots/easyshop.webp',
    imageAlt: 'EasyShop 跨平台电商认证与移动端登录界面',
    liveUrl: 'https://easy-shop-liart.vercel.app',
    repoUrl: 'https://github.com/WildBlue58/EasyShop',
    stars: 6,
    statusLabel: '在线可访问',
    stack: ['Vue 3', 'TypeScript', 'uni-app', 'Node.js', 'Express', 'MySQL', 'JWT'],
    highlights: [
      'GitHub 获得 6 Stars，完整打通用户、商品、购物车、订单与地址全业务域',
      '前端以 uni-app 统一封装多端能力，后端以 RESTful API + JWT 保证鉴权清晰',
      '配套响应式 H5 演示部署，可直接检验登录鉴权与交互动线',
    ],
    architectureNote:
      '按业务域切分路由与 Store 模块，请求层统一拦截 Token 续签与错误提示。',
  },
  {
    id: 'visionlex',
    name: 'VisionLex',
    cnName: '图词 · AI 视觉识图英语学习平台',
    category: 'ai-agent',
    year: '2025.11',
    tagline: '上传现实场景照片，自动拆解物体词汇、例句与语音跟读的交互式语言应用',
    summary:
      '结合视觉多模态大模型与浏览器语音朗读的趣味学习工具。用户拖拽或拍照上传生活图片，即可自动提取场景核心词汇并沉淀每日学习计数与复习历史。',
    image: '/shots/visionlex.webp',
    imageAlt: 'VisionLex 图词图片上传与学习计数界面',
    liveUrl: 'https://vision-lex.vercel.app',
    repoUrl: 'https://github.com/WildBlue58/VisionLex',
    stars: 1,
    statusLabel: '在线可访问',
    stack: ['React 19', 'Vite 6', 'Vision AI', 'Web Speech API', 'Tailwind CSS'],
    highlights: [
      '拖拽上传即触发视觉分析，生成词汇、释义与场景语境联动卡片',
      '内置语音朗读与本地学习记录统计（总计 / 今日 / 历史回溯）',
      '极简单核心焦点的交互设计，上手零学习成本',
    ],
    architectureNote:
      '图片在客户端做轻压缩后请求视觉接口，学习进度本地持久化并实时更新头部仪表徽章。',
  },
  {
    id: 'graphics-lab',
    name: 'Graphics Lab',
    cnName: '浏览器内实时运行的 Python 图形学实验室',
    category: 'frontend',
    year: '2026.12',
    tagline: '内置离线 Python / NumPy / Pillow，网页里改代码 0.4s 实时渲染材质球与纹理采样',
    summary:
      '为深入掌握计算机图形学而构建的互动式实验书籍。无需安装任何环境，在浏览器里直接编辑漫反射光照、MVP 投影、纹理采样与骨骼蒙皮 Python 脚本，拖动滑块反向同步代码变量并实时看渲染图。',
    image: '/shots/graphics-lab.webp',
    imageAlt: 'Graphics Lab 在网页中编辑 Python 光照角度并实时渲染材质球的界面',
    repoUrl: 'https://github.com/WildBlue58',
    statusLabel: '离线交互实验 · 浏览器实测',
    stack: ['Python (Pyodide)', 'NumPy', 'Pillow', 'WebAssembly', 'Interactive Canvas'],
    highlights: [
      '代码编辑器与参数滑块双向绑定，停止输入 0.4 秒自动执行并刷新右侧渲染帧',
      '覆盖漫反射光照、双线性纹理采样、透视深度与 glTF 蒙皮数学实验',
      '与腾讯光子 Three.js FBX 预览实习经历形成理论与工程双向闭环',
    ],
    architectureNote:
      '静态网页加载离线 Pyodide 运行时，将 NumPy 图像数组编码为 PNG Data URL 零后端往返呈现。',
  },
  {
    id: 'jd-dashboard',
    name: 'JD Dashboard',
    cnName: '电商数据可视化监控大屏',
    category: 'frontend',
    year: '2025.05',
    tagline: 'Vue 3 + ECharts + Node.js 多维指标联动的数据可视化仪表板',
    summary:
      '面向电商销售与运营分析的实时可视化大屏，涵盖多图表联动、品类排行与趋势钻取。注：原演示域名已下线，此处仅提供干净的 GitHub 源码仓库入口。',
    image: '/shots/jd-dashboard.webp',
    imageAlt: 'JD Dashboard 数据大屏源码归档展示',
    repoUrl: 'https://github.com/WildBlue58/jd-dashboard',
    stars: 1,
    statusLabel: '仅源码归档',
    stack: ['Vue 3', 'ECharts', 'Node.js', 'Data Visualization'],
    highlights: [
      '封装多套 ECharts 响应式图表组件与自适应视口缩放策略',
      '配套 Node.js 数据模拟接口，展示电商核心转化与品类指标',
      '严格校验外链有效性，不挂失效 Demo 链接',
    ],
    architectureNote:
      '独立图表封装层统一处理 resize 防抖与主题配置，降低大屏页面维护成本。',
  },
]

export const INTERNSHIPS: InternshipItem[] = [
  {
    id: 'tencent-lightspeed',
    company: '腾讯光子工作室群',
    logo: '/logos/logo_tencent.png',
    logoAlt: '腾讯光子工作室群 Logo',
    department: '光子艺术部',
    product: 'LightMarket / 和平精英 AI 资产平台',
    role: '技术美术（全栈开发实习生）',
    period: '2026.04 — 至今',
    city: '深圳',
    scaleTag: '9.1 万行核心前端源码 · 4.8 万+ 美术资产',
    overview:
      '面向游戏美术资产生产链路，独立推进 LightMarket 资产平台（约 9.1 万行前端源码）全周期演进，承担现代构建与全量 TS 迁移、AI 混合检索、高并发缓存、Three.js 3D 预览内核及企业级认证安全治理。',
    featured: true,
    metrics: [
      { value: '9.1 万行', label: '核心源码全周期演进 · TS 严格模式 97.6%（434 文件）' },
      { value: '5162 → 1066', label: '核心搜索页拆分收口 · 405 单测 + 101 E2E 门禁' },
      { value: '4.8 万+', label: '文本向量 / 相似资产 / 关键词六维混合检索' },
      { value: 'DOM ≤ 120', label: '5000 项虚拟化 · 50 条批量取图 1 次 454ms' },
    ],
    modules: [
      {
        title: '工程现代化重构与全量 TS 迁移',
        detail:
          '主导将 CRA 5 / Jest 迁移至 Vite 7 + Vitest 4 + ESLint 9，分批推进业务代码 TS 严格模式迁移（434 个 TS/TSX 文件，占比 97.6%）；接入 OpenAPI 契约类型校验门禁、消除循环依赖，拆分核心搜索页（5162 → 1066 行），维护 405 个单测 + 101 个 E2E 与 WebGL 串行快跑门禁。',
      },
      {
        title: 'AI 混合检索与高频竞态治理',
        detail:
          '对接文本向量、相似资产与关键词混合检索及六维筛选，支撑 4.8 万+ 级资产检索与直链自动定位；基于 project_path 隔离多工作室私库及暗黑参考库，采用纯策略计划函数与 AbortSignal + 代际号防止高频切换时的迟到响应污染。',
      },
      {
        title: '全链路加载与首屏性能优化',
        detail:
          '实现 500 项起列表/网格虚拟化（5000 项 Mock 目录 DOM ≤ 120）与动作库分页渐进出卡；将逐卡取图重构为批量预取 + LRU / IndexedDB 代际隔离缓存（50 条结果仅 1 次批量请求 454ms、单图请求为 0），按需懒加载详情抽屉并拆分 vendor 分块瘦身首屏。',
      },
      {
        title: '3D / 动作 / 材质在线预览内核',
        detail:
          '基于 Three.js 构建统一预览内核，实现 GLB/FBX 二进制头校验、ASCII FBX 注释误判兼容、动作与角色骨架运行时组合（69 条动作校验、67 根骨骼树观察）、LOD 切换、HDR 光照与多通道贴图灯箱，建立卸载中止与 WebGL/GPU 资源显式释放机制。',
      },
      {
        title: '企业认证、多域路由与安全治理',
        detail:
          '实现 OIDC / PKCE 单飞续期、Device Flow 卸载/迟到守卫及 UE 客户端随机回环端口安全回跳；适配正式域名与内网健康探测自动跳转，落地双权限校验、下载申领合规拦截及静态配置与埋点 URL 敏感参数脱敏。',
      },
    ],
    stack: [
      'React 18',
      'TypeScript 5',
      'Three.js',
      'Vite 7',
      'Node.js',
      'OpenAPI',
      'Vitest',
      'Playwright',
    ],
  },
  {
    id: 'jiesheng-mes',
    company: '节升工业软件',
    logo: '/logos/logo_jiesheng.png',
    logoAlt: '节升工业软件 Logo',
    department: '工业软件研发部',
    product: 'MES / MOM 制造执行系统',
    role: '全栈开发实习生 · 前后端与业务流程开发',
    period: '2025.10 — 2026.03',
    city: '广东',
    website: 'https://www.gdjshl.cn',
    websiteLabel: 'gdjshl.cn',
    scaleTag: '工业制造执行全链路 · PostgreSQL 强一致闭环',
    overview:
      '参与 MES / MOM 全栈开发，独立覆盖生产执行领域建模、PostgreSQL 并发事务一致性、万级历史数据幂等导入、通用字段权限与跨工序在途备料追踪，并主导多角色真实浏览器验收。',
    metrics: [
      { value: '30,113 × 47', label: '历史生产数据导入 0 失败 · 重复导入 0 新增/更新' },
      { value: '5 类并发', label: '真实 PostgreSQL 双 Session 锁序与余量竞争拦截' },
      { value: 'FieldPolicy', label: '表单隐藏/只读前后端统一拦截与组织隔离' },
      { value: '全链路闭环', label: '领域模型 → Alembic → FastAPI → Vue 3 页面' },
    ],
    modules: [
      {
        title: '生产执行领域闭环',
        detail:
          '贯穿领域模型、Alembic 迁移、FastAPI 服务与 Vue 页面，实现工单审核、串并行派工、分次报工、返工及委外收发；以已审核单据统一数量口径，在隔离环境完成多角色业务验收。',
      },
      {
        title: 'PostgreSQL 并发一致性',
        detail:
          '围绕派工、报工、工序转移及委外收发建立事务、固定锁序与余量校验；通过真实 PostgreSQL 双 Session 的 5 类并发竞争验证，彻底阻止超报、超发和超收。',
      },
      {
        title: '批量历史数据幂等导入',
        detail:
          '扩展生产历史导入，支持字段映射、来源保留、整批回滚与幂等校验；本地 PostgreSQL / Chrome 实测验收 30,113 行、47 列，失败 0，重复导入新增与更新均为 0。',
      },
      {
        title: '通用字段权限（FieldPolicy）',
        detail:
          '扩展 FieldPolicy 为表单隐藏 / 只读策略，联动动态样本、批量修改与导出；后端统一拦截受限字段写入并过滤响应，完成管理员 / 操作员浏览器验收，保留只读原值与组织隔离。',
      },
      {
        title: '多工艺备料在途流转',
        detail:
          '实现跨工序独立转出、在途跟踪与确认转入，结合行锁与版本校验保护流转顺序；交付动态工序报表及 CSV 导出，在真实浏览器验证逐工序流转、持久化与库存边界。',
      },
    ],
    stack: [
      'Vue 3',
      'Element Plus',
      'Pinia',
      'FastAPI',
      'SQLAlchemy',
      'PostgreSQL 14',
      'Alembic',
    ],
  },
  {
    id: 'kongpaper',
    company: 'ThinkThinkSyn',
    logo: '/logos/logo_thinkthinksyn.png',
    logoAlt: 'ThinkThinkSyn / KongPaper Logo',
    department: '香港 DSE / IELTS 在线教育',
    product: 'KongPaper（AI 教育平台）',
    role: '全栈开发实习生',
    period: '2025.06 — 2025.09',
    city: '深圳',
    website: 'https://kongpaper.com',
    websiteLabel: 'kongpaper.com',
    scaleTag: '10,000+ C 端用户 · 多角色三端协同',
    overview:
      '参与累计服务 1w+ 用户的 C 端 AI 教育平台，覆盖 AI 题目生成、作文批改、三端课堂管理、升学查询与学习数据分析全链路工程交付。',
    metrics: [
      { value: '10,000+', label: '累计服务香港 DSE / IELTS 在线教育用户' },
      { value: '3 端协同', label: '学校管理员 / 教师 / 学生角色守卫与统一契约' },
      { value: '3 大新学科', label: 'BAFS / ICT / 数学统一 paper type 注册架构' },
    ],
    modules: [
      {
        title: '多角色 Classroom 权限与实体管理',
        detail:
          '参与学校管理员、教师与学生三端建设，交付学校、班房、教师、学生、管理员等实体管理页面及角色守卫，统一课堂管理 API、Hooks、类型与权限入口。',
      },
      {
        title: '学生作业与教师出卷闭环',
        detail:
          '建设学生作业列表/详情及 MCQ、Listening 分题型作答查看器，打通教师 AI 试卷生成、作业创建与发布链路，并统一课堂 API、类型和双端页面状态。',
      },
      {
        title: 'DSE 多学科试卷注册工程',
        detail:
          '扩展 BAFS、ICT 与数学试卷生成能力，新增统一 API、数据 Hooks、页面路由与 paper type 注册机制，显著减少多学科生成页面的重复接入成本。',
      },
    ],
    stack: [
      'Next.js 15',
      'React',
      'TypeScript',
      'SWR',
      'Zustand',
      'Tailwind CSS',
      'NextAuth',
      'Socket.IO',
    ],
  },
]

export const CRAFT_STEPS = [
  {
    id: 'step-contract',
    index: '01',
    title: '先锁定契约与事实源',
    lead: '先画清数据流、状态机与失败恢复路径，再动第一行 UI 代码。',
    detail:
      '无论是 MES 里的 PostgreSQL 固定锁序，还是 RelayFlow 里的 LangGraph Checkpoint + 幂等表，我都先确立唯一事实源，让 UI 状态永远是对后端真实状态的忠实投影。',
    artifact: 'PostgreSQL SSOT · Idempotency Key · OpenSpec',
  },
  {
    id: 'step-interface',
    index: '02',
    title: '把交互细节做进物理手感',
    lead: '界面不只为了好看，而是用反馈速度和信息层级把复杂能力讲清楚。',
    detail:
      '从腾讯光子 5000 项文件工作台虚拟化与 1 次批量取图，到本页可拖拽拨动的 Switchboard 矩阵与 3D 弧面真机墙，动效永远服务于空间理解与操作确定性。',
    artifact: 'Virtualization · Web Worker · Motion + Lenis',
  },
  {
    id: 'step-verify',
    index: '03',
    title: '真实浏览器与自动化回归收口',
    lead: '每个功能都以真实运行截图、并发验证与回归测试作为交付终点。',
    detail:
      '结合 Codex、MCP 与 Playwright / ego-browser 建立“编码 → 实机验收 → 截图留证 → 回归防退化”的工程闭环，不靠肉眼猜测上线。',
    artifact: 'Playwright · ego-browser · Eval Harness',
  },
]
