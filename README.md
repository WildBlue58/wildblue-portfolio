# WildBlue Portfolio · 个人作品集

一座 **夜航玻璃唱片室（Night Voyage Glass Room）**：深海夜色 + WebGL2 液态玻璃导航 + 可旋转的玻璃唱片机 + 3D 弧面真机作品墙，完整展示 WildBlue 的 GitHub 开源项目、本地旗舰原型与三段生产级全栈实习履历。

首屏提供可点歌跳章节的周杰伦歌名目录、可拖拽拨动的 WILDBLUE 液态玻璃点阵开关；液态玻璃只用于浮动导航、播放控件、筛选条与弹层，正文回到瓷纸实面保证可读性。所有周杰伦元素仅为歌名与氛围致敬，不含任何音频或版权图片。

作品配图全部来自各项目最新生产构建的真实运行画面；打开任一项目详情，可在「实机截图 / 在线实时预览」之间切换，直接内嵌加载线上站点交互体验。

## 技术栈与设计约束

- **框架与样式**：React 19 · TypeScript · Vite 8 · Tailwind CSS v4
- **自托管字体**：Space Grotesk Variable · Inter Variable · JetBrains Mono Variable · Instrument Serif
- **液态玻璃**：`liquid-glass-surfaces`（WebGL2 折射玻璃 tabs，用于首屏导航与项目筛选条；不支持 WebGL2 时自动降级为 CSS 玻璃导航）
- **动效与交互**：Motion (`motion/react`) + Lenis 平滑滚动 + Canvas2D 夜航场景；严格遵循 `prefers-reduced-motion`，唱片旋转与作品墙漂移均提供可见暂停/恢复按钮
- **现代 Web 能力**：原生 `<dialog closedby="any">` + `@starting-style` / `overlay` / `transition-behavior: allow-discrete` 顶层进出场动画与回退；LCP 图片 `fetchpriority="high"` 与首屏以下 `loading="lazy"`
- **文档**：产品真源见 `PRODUCT.md`，9 节视觉规范见 `DESIGN.md`

## 本地运行与构建

```bash
pnpm install
pnpm dev
pnpm run lint
pnpm run build
```

## 收录项目

- **RelayFlow**（2★，在线 Demo）：LangGraph + FastMCP + AG-UI 1.0 可恢复 AI Agent 工作流编排台
- **Greenly**（12★）、**EasyShop**（6★）、**VoiceForge-AI**（4★）、**RAGShuttle**（2★）、**WeaveDream**（1★）、**VisionLex**（1★）、**JDDashBoard**（1★）均为最新 UI/UX 改版后的在线站点（共 7 个 Vercel 活站）
- **Graphics Lab**（离线可交互 Python 图形学实验室）

> RAGShuttle 的界面与交互已在线；其问答链路依赖部署环境中的 Embedding 与 Supabase 凭据，未配置时页面会给出明确错误与重试入口，不会伪造回答。
