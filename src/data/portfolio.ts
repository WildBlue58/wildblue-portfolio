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
  name: 'WildBlue',
  role: 'AI 应用全栈与前端交互工程师',
  location: '深圳 · 东华理工大学软件工程 2028 届（专业前 5%）',
  availability: '2028 届 · 开放 2027 暑期 / 日常 AI 全栈实习',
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
    liveUrl: 'https://WildBlue58.github.io/RelayFlow/',
    repoUrl: 'https://github.com/WildBlue58/RelayFlow',
    statusLabel: '在线 Demo · 0-Token Replay',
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
    cnName: '小养 · 植物养护手账',
    category: 'ai-agent',
    year: '2025.08',
    tagline: '把植物档案、今日养护、计划提醒与 AI 咨询，收进一本安静清晰的植物养护手账',
    summary:
      '面向植物爱好者的个人植物养护工作台。Botanical Atelier 植物养护手账设计覆盖首页、植物档案、养护计划、AI 助手与个人中心：按位置与健康状态筛选植物，一键浇水真实写入下次浇水周期，识别结果以结构化卡片呈现并支持连续追问。',
    image: '/shots/greenly.webp',
    imageAlt: 'Greenly 小养桌面端首页：植物养护手账、健康概览与今日养护',
    liveUrl: 'https://greenly-olive.vercel.app',
    repoUrl: 'https://github.com/WildBlue58/Greenly',
    stars: 12,
    statusLabel: '在线可访问',
    stack: ['React 19', 'TypeScript 5.8', 'Vite 6', 'Zustand 5', 'React Vant'],
    highlights: [
      'Botanical Atelier 植物养护手账视觉系统覆盖首页、档案、养护、AI 助手与个人中心',
      '植物档案支持搜索、健康状态与摆放位置筛选；立即浇水会真实写入上次 / 下次浇水周期',
      'AI 助手直接消费 store 流式消息，植物识别以结构化结果卡呈现并支持连续追问',
    ],
    architectureNote:
      'React 19 + Zustand 5 单一状态源：植物、任务与养护记录同源派生首页概览，并迁移兼容旧版 localStorage 中的默认图片地址。',
  },
  {
    id: 'voiceforge',
    name: 'VoiceForge AI',
    cnName: '声铸 · 浏览器端本地语音工作台',
    category: 'ai-agent',
    year: '2025.10',
    tagline: '零后端依赖，在浏览器 Web Worker 中本地推理微软 SpeechT5 并导出 16 kHz WAV',
    summary:
      '把脚本编辑、7 种 CMU Arctic 英语音色试听、SpeechT5 端侧合成、真实波形播放与 16 kHz WAV 导出放进同一条音轨。模型在浏览器内运行，不上传脚本，也不需要推理 API Key，缓存权重后即可离线合成。',
    image: '/shots/voiceforge.webp',
    imageAlt: 'VoiceForge AI 桌面端音轨工作区：脚本、波形预览、音色架与本地推理状态',
    liveUrl: 'https://voice-forge-ai.vercel.app',
    repoUrl: 'https://github.com/WildBlue58/VoiceForge-AI',
    stars: 4,
    statusLabel: '在线可访问',
    stack: ['React 19', 'TypeScript', 'Vite 6', 'Transformers.js', 'ONNX', 'Web Worker'],
    highlights: [
      'SpeechT5 encoder / decoder / HiFi-GAN 量化 ONNX 权重全部在浏览器内推理，缓存后支持离线使用',
      '7 种 CMU Arctic 英语音色试听 + 真实振幅波形播放（倍速、定位、回放）与 16 kHz WAV 下载',
      'Web Worker 隔离重计算，模型下载进度、失败重试与「模型已就绪」都来自真实运行态',
    ],
    architectureNote:
      '主线程只负责脚本、音轨与试听交互，分词、声学模型与声码器全部封装在独立 Worker 通道中；试听固定短句不会改变当前所选音色。',
  },
  {
    id: 'ragshuttle',
    name: 'RAGShuttle',
    cnName: '羽智 RAG · 羽毛球场边知识台',
    category: 'ai-agent',
    year: '2025.10',
    tagline: '先检索 Supabase pgvector，再流式作答，把依据与知识边界一并摆在你面前',
    summary:
      '面向羽毛球专业领域的可追溯 RAG 知识台。问题经 Embedding 检索最多 3 段、相似度高于 0.7 的片段，再交由模型流式作答；正文编号引用与来源面板互相定位，未命中时醒目标注回答缺少可追溯来源。',
    image: '/shots/ragshuttle.webp',
    imageAlt: 'RAGShuttle 桌面端场边知识台：深绿球场主视觉与暖纸对话区',
    liveUrl: 'https://rag-shuttle.vercel.app',
    repoUrl: 'https://github.com/WildBlue58/RAGShuttle',
    stars: 2,
    statusLabel: '界面在线 · 问答待配置密钥',
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'Vercel AI SDK 4', 'Supabase pgvector'],
    highlights: [
      '编号引用 + 来源面板：展示本次实际命中的条目标题、域名、相似度、更新时间与原文链接',
      '支持停止生成、重试、复制回答、新对话与 Shift+Enter 换行；失败后保留用户问题并可重新检索',
      '场边知识台视觉：深绿球场、暖纸阅读区与羽毛球黄，桌面双栏、移动端单列并覆盖完整焦点状态',
    ],
    architectureNote:
      'Next.js Route Handler 执行「Embedding → Supabase RPC 检索 → gpt-4o-mini streamText」，检索来源通过 AI SDK annotation 随流下发到前端。当前线上环境的 Embedding 与 Supabase 凭据需重新配置。',
  },
  {
    id: 'weavedream',
    name: 'WeaveDream',
    cnName: '织梦 · 纯前端可视化低代码编辑器',
    category: 'frontend',
    year: '2025.11',
    tagline: '从空白页或预设起稿，拖拽编排组件树、实时调属性、撤销重做并导出 JSON',
    summary:
      '在浏览器中搭建、调整并导出页面的可视化编辑器。深石墨色专业工作台搭配暖白画布：左侧组件库与图层、中间可切换桌面 / 手机宽度的画布、右侧属性检查器，全部由当前组件树实时驱动。',
    image: '/shots/weavedream.webp',
    imageAlt: 'WeaveDream 织梦三栏编辑器：组件库、暖白画布与属性检查器',
    liveUrl: 'https://weave-dream.vercel.app',
    repoUrl: 'https://github.com/WildBlue58/WeaveDream',
    stars: 1,
    statusLabel: '在线可访问',
    stack: ['React 19', 'TypeScript 5.8', 'Vite 7', 'Zustand', 'react-dnd', 'Tailwind CSS 4'],
    highlights: [
      '空白画布提供三种可继续拆分的真实组件树预设，组件库支持拖拽与点按双路径添加',
      '九种基础物料与嵌套层级管理：图层树、祖先路径、按物料定制的属性编辑器实时反映到画布',
      '克制的历史模型：增删、移动、复制粘贴与属性修改均可撤销重做，连续输入合并为一次变更',
      '桌面三栏 / 移动底部三入口，画布可切换桌面与手机宽度，支持实时预览与 JSON 导出',
    ],
    architectureNote:
      '编辑器画布、图层树与运行时预览共用同一棵组件树状态；属性变更、选区与撤销历史集中在 Store 中，导出即为可继续处理的标准 JSON。',
  },
  {
    id: 'easyshop',
    name: 'EasyShop',
    cnName: '暖纸色精选集市 · 跨端电商',
    category: 'fullstack',
    year: '2025.08',
    tagline: 'Vue 3 + uni-app 一套代码覆盖小程序 / H5 / App，内置纯前端演示数据闭环',
    summary:
      '完整的前后端分离电商工程实践。Market Street 暖纸色设计语言贯穿登录、商品、购物车、订单与个人中心；默认启用浏览器内置 mock 路由，无需后端即可完整走完「登录 → 逛店 → 加购 → 结算 → 订单」闭循环。',
    image: '/shots/easyshop.webp',
    imageAlt: 'EasyShop 桌面端登录页：墨绿品牌区与暖纸登录表单分屏',
    liveUrl: 'https://easy-shop-liart.vercel.app',
    repoUrl: 'https://github.com/WildBlue58/EasyShop',
    stars: 6,
    statusLabel: '在线可访问',
    stack: ['Vue 3', 'TypeScript', 'uni-app', 'Vite 5', 'Node.js', 'Express'],
    highlights: [
      '内置 TypeScript mock 路由，静态 Vercel 部署也能完成登录、商品、购物车、结算与订单全链路',
      'Market Street 暖纸色设计延伸到全部页面：登录分屏、商品浏览、购物车、订单与个人中心',
      '演示账号 admin / 123456 一键填入，购物车与订单状态持久化在浏览器 localStorage',
    ],
    architectureNote:
      '同一套业务代码抽象请求适配层：默认走内置 mock 数据，配置 VITE_API_BASE_URL 即可无痛切换到 Express + MySQL 真实后端。',
  },
  {
    id: 'visionlex',
    name: 'VisionLex',
    cnName: '图词 · 摄影手账式 AI 英语词汇学习',
    category: 'ai-agent',
    year: '2025.11',
    tagline: '上传一张照片，让 AI 挑出一个入门英文词，读例句、听发音，再收进自己的学习手账',
    summary:
      '把日常拍成一本英文手账。上传照片或打开内置示例胶卷，获得 A1–A2 单词、例句、画面描述与朗读；支持主动回忆、学习统计、生词收藏与带版本的 JSON 备份。',
    image: '/shots/visionlex.webp',
    imageAlt: 'VisionLex 桌面端摄影手账：中央取景器、单词便笺与右侧学习手账',
    liveUrl: 'https://vision-lex.vercel.app',
    repoUrl: 'https://github.com/WildBlue58/VisionLex',
    stars: 1,
    statusLabel: '在线可访问',
    stack: ['React 19', 'TypeScript', 'Vite 6', 'Moonshot Vision', 'LocalStorage'],
    highlights: [
      '内置示例胶卷零 Key 可体验：取景器 → 单词便笺 → 主动回忆 → 收进手账的三步路径',
      'AI 单词便笺返回 A1–A2 英文词、例句、画面描述与分句解释；示例便笺明确标注，不伪装成 AI 返回',
      '学习手账本地持久化今日新词 / 累计学习 / 收藏生词，并支持带版本的 JSON 备份与恢复',
    ],
    architectureNote:
      '图片在浏览器端压缩后请求 Moonshot 视觉服务，语音经由 Vercel 反向代理；学习记录、生词与示例照片数据优先保存在 localStorage。',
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
    name: 'JDDashBoard',
    cnName: '炭黑电商数据驾驶舱',
    category: 'frontend',
    year: '2025.05',
    tagline: 'Vue 3 + TypeScript + ECharts 5 + Express 全栈电商数据驾驶舱，口径可核对、图表可展开',
    summary:
      '面向电商销售与运营分析的数据驾驶舱。摘要、四张图表与可展开数据表共享同一次取数与刷新周期，页面集中标注成交额、峰值、榜首与地域覆盖的统计口径；本地模拟样本与演示边界在页面、接口和文档中均有声明。',
    image: '/shots/jd-dashboard.webp',
    imageAlt: 'JDDashBoard 桌面端炭黑数据驾驶舱：成交额摘要、24 小时趋势与品类占比',
    liveUrl: 'https://jd-dashboard-ten.vercel.app',
    repoUrl: 'https://github.com/WildBlue58/JDDashBoard',
    stars: 1,
    statusLabel: '在线可访问',
    stack: ['Vue 3', 'TypeScript', 'ECharts 5', 'Express', 'Vercel Functions'],
    highlights: [
      '摘要、四张图表与数据表共享同一次取数与 30 秒刷新周期，口径说明可一键展开核对',
      '品类图例支持键盘焦点与点击筛选，环形图、中心读数与数据表保持同步',
      '全栈 TypeScript：浏览器应用、地图数据、Express API 与 Vercel Function 统一类型检查',
      '390 px 视口重排为单列阅读顺序，图表语义标签与可展开数据表兼顾键盘与读屏用户',
    ],
    architectureNote:
      '浏览器 UI 每 30 秒拉取同源 /api/*；本地由 Express 提供 API，线上由单一 Vercel Function 承接，两侧共用 JDDataService 的样本生成逻辑。',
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
