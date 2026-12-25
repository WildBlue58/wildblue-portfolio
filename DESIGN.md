# DESIGN.md — WildBlue Portfolio (Switchboard × 3D Scroll Walls)

## 1. 主题氛围与视觉世界（Theme & Atmosphere）
- **融合定位**：克莱因蓝物理开关面板（`Switchboard Folio` 的触觉工程感）与高留白建筑画廊（`3D Scroll Walls` 的空间纵深感）双幕结构。
- **拒绝清单**：禁止紫蓝 AI 渐变、禁止标题上方大写眉标（kicker/eyebrow）、禁止渐变字、禁止嵌套卡片、禁止 emoji 充当图标、禁止同一容器同时叠边框和重阴影。

## 2. 配色角色（Color Roles）
- `--cobalt`: `#1B3CF0`（主品牌色，仅用于 Switchboard 开关首屏、关键激活态与底部开关联系条）
- `--cobalt-deep`: `#132AC0`（开关槽底色与深按压态）
- `--cobalt-tint`: `#DCE4FF`（克莱因蓝背景上的次级说明文字，同色相浅调，绝不用灰）
- `--canvas`: `#F7F7F5`（主阅读画布，微暖建筑纸白）
- `--surface`: `#FFFFFF`（项目展示容器与弹窗底色）
- `--ink`: `#0D1117`（主标题与正文，对比度 > 15:1）
- `--ink-2`: `#3A4352`（次级正文，对比度 > 8:1）
- `--ink-muted`: `#636E7E`（元信息与时间刻度，对比度 ≥ 4.8:1）
- `--line`: `#E2E5EB`（单一层级边框）
- `--status-live`: `#0F7B5F`（在线可访问状态点，配 `#EAF7F2` 底）

## 3. 排版规则（Typography）
- **Display**: `'Space Grotesk Variable'`（自托管）+ 中文回退 `'PingFang SC', 'Microsoft YaHei', sans-serif`；字距下限 `-0.03em`，`text-wrap: balance`。
- **Body**: `'Inter Variable'`（自托管）+ 中文无衬线，正文行宽 `65–72ch`，行高 `1.65`。
- **Data / Metrics / Code**: `'JetBrains Mono Variable'`（自托管），仅用于真实数据、开关计数、星标、技术标签与时间区间，强制 `font-variant-numeric: tabular-nums`。

## 4. 组件样式（Component Primitives）
- **Toggle Switch Cell**：克莱因蓝凹槽 + 白色拨片，支持 pointer down + drag 连续拨动与单点切换。
- **Filter Tabs**：单行胶囊条，使用 `motion/react` `layoutId` 弹性底色指示器。
- **Project Frame**：单一 `1px solid var(--line)` 边框 + `16px` 圆角，无双重投影；hover 时边框转 `--cobalt`、真机截图轻缩放 `1.02`。
- **Case-Study Sheet**：原生 `<dialog closedby="any">`，带 `@starting-style` + `overlay` + `transition-behavior: allow-discrete` 入出场动画与 Safari/Firefox 回退。
- **Floating Dock**：底部居中的 macOS 风格交互 Dock，轻磨砂白底 + 单层清晰阴影，悬停呈现平滑弹簧缩放。

## 5. 布局原则（Layout & Rhythm）
- 首屏全宽满视口 Switchboard 交互面板（桌面 100svh 紧凑完整呈现在一屏内）。
- 第二幕 3D 弧面作品墙：桌面端左右双弧面透视列随滚动向两侧展开露出居中宣言；移动端自动降级为横向流畅展示带，绝不溢出或裁切。
- 精选项目采用 **1 个 12 列宽幅主展 + 非对称交错画廊**，打破机械等宽卡片网格。
- 标题上方留白始终大于下方留白（section padding `96px–128px`）。

## 6. 层次纵深（Elevation & Motion）
- 仅使用 2 个动效引擎：**Motion (`motion/react`)** + **Lenis**。
- 两大签名交互瞬间：1）首屏 Switchboard 实时拖拽拨动开关；2）第二幕 3D Scroll Walls 滚动展开透视墙与逐词亮起宣言。
- 持续漂移类动画提供显式“暂停/继续动效”按钮，并严格区分 `@media (prefers-reduced-motion: no-preference)` 与 `reduce`。

## 7. Do & Don't
- **Do**：每张真机截图注明真实宽高比防止 CLS；LCP 关键图设 `fetchpriority="high"`，首屏以下仅用 `loading="lazy"`；全站定制 `::selection`、滚动条与 `:focus-visible` 外框。
- **Don't**：不挂 404 死链（`jd-dashboard` 仅展示源码入口）；不放未核实指标；不给任何标题加小号英文大写眉标。

## 8. 响应式断点（Responsive）
- Desktop (`>= 1024px`)：完整 43×11 开关矩阵、左右 3D 弧面墙、12 列非对称展区、底部 Dock。
- Tablet (`640px–1023px`)：27×9 开关矩阵、双列项目展区。
- Mobile (`< 640px`)：19×7 开关矩阵（支持触控滑动拨动）、横向作品预览条、单列项目流、精简 Dock。

## 9. Agent 提示（Agent Notes）
- 所有项目数据集中维护在 `src/data/portfolio.ts`，真实截图统一位于 `public/shots/`。
- 每次视觉改动后必须用 `ego-browser` 截取桌面（1440×900）和移动端（390×844）实机画面并核对零控制台报错。
