# WildBlue Portfolio · 王博扬个人作品集

基于 **Switchboard Folio**（可拖拽拨动的克莱因蓝开关矩阵）与 **3D Scroll Walls**（左右 3D 弧面真机作品墙）双幕融合的个人作品集网站，完整展示 WildBlue 的 GitHub 开源项目、本地旗舰原型与三段生产级全栈实习履历。

## 技术栈与设计约束

- **框架与样式**：React 19 · TypeScript · Vite 8 · Tailwind CSS v4
- **自托管字体**：Space Grotesk Variable · Inter Variable · JetBrains Mono Variable
- **动效与交互**：Motion (`motion/react`) + Lenis 平滑滚动；严格遵循 `prefers-reduced-motion` 并提供作品墙漂移暂停/恢复按钮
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

- **RelayFlow**（旗舰原型）：LangGraph + FastMCP + AG-UI 1.0 可恢复 AI Agent 工作流编排台
- **Greenly**（12★，在线）、**EasyShop**（6★，在线）、**VoiceForge-AI**（4★，在线）、**RAGShuttle**（2★，在线）、**WeaveDream**（1★，在线）、**VisionLex**（1★，在线）
- **Graphics Lab**（离线可交互 Python 图形学实验室）、**JD Dashboard**（1★，仅源码归档）
