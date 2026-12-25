# DESIGN.md — WildBlue Portfolio（夜航玻璃唱片室 / Night Voyage Glass Room）

## 1. 主题氛围与视觉世界（Theme & Atmosphere）
- **定位**：深夜海面般的「唱片室」——黑胶唱片、玻璃镜片、月色光束与瓷纸内页。访客先被可旋转的唱片机、歌名章节与液态玻璃导航吸引，再沿着真实作品墙、项目陈列馆与实习履历完成工程能力验证。
- **液态玻璃原则**：玻璃只作为功能性 chrome——首屏导航 tabs、项目筛选条、唱片机控制 chip、浮动 Dock、弹窗与遮罩。正文与长列表落在不透明瓷纸/实面卡片上，保证长读可读性。
- **真实折射**：首屏导航与项目筛选条使用 `liquid-glass-surfaces` 的 WebGL2 玻璃 lens 对场景 canvas 做实时采样；不支持 WebGL2 时降级为带高光与内阴影的 CSS 玻璃按钮。
- **拒绝清单**：紫色 AI 渐变、渐变字、霓虹发光描边、宽发光边、标题上方大写眉标（kicker/eyebrow）、嵌套卡片、emoji 充当图标、未授权音频/图片、任何真名。
- **周杰伦元素**：仅以歌名、唱片机、黑胶标签、`哎哟，不错哦。` 与章节歌单作氛围致敬；不包含音乐、歌词、专辑封面或肖像。歌名目录是可点击的页面章节导航。

## 2. 配色角色（Color Roles）
| Token | 值 | 使用位置 |
|---|---|---|
| `--color-night` | `#06161c` | 页面基色、首屏/页脚深海底色 |
| `--color-night-2` / `--color-night-3` | `#0b252d` / `#12343d` | 夜航场景、玻璃后的色调、旗舰展台渐变 |
| `--color-porcelain` | `#f3f2ed` | 阅读纸面、瓷纸卡片、深色场景上的主文字/按钮 |
| `--color-surface` | `#fbfaf6` | 纸面卡片与内页的微亮实面 |
| `--color-sea` / `--color-sage` / `--color-sage-deep` | `#25414a` / `#557b79` / `#3b625f` | 链接/强调、图标、纸面对焦环与次级强调 |
| `--color-salt` / `--color-mist` | `#e4efeb` / `#c7e4e5` | 夜色中的正文/次级文字、玻璃高光与标题衬线色 |
| `--color-ember` / `--color-ember-soft` / `--color-ember-ink` | `#e58b6a` / `#f4bfa8` / `#a84c2e` | 仅唱片标签与极少量暖色强调；深色上文字用 `ember-soft` 或 `ember`，纸面上用 `ember-ink`（≥4.6:1） |
| `--color-ink` / `--color-ink-2` / `--color-ink-muted` | `#202929` / `#3d4b4c` / `#5c6c6c` | 纸面正文三档（对比度 ≥ 4.9:1） |
| `--color-line` / `--color-line-strong` | `#d8d6cf` / `#b8c3c0` | 纸面分隔与细线 |
| `--color-mint` / `--color-live` / `--color-live-soft` | `#8fd8c7` / `#1f7567` / `#dcefe8` | 在线状态、成功/可用提示 |

`--color-cobalt*` 仅保留为旧类名兼容别名，不再承担主视觉。

## 3. 排版（Typography）
- **Display / UI**：`Space Grotesk Variable` + `PingFang SC / Microsoft YaHei`。中文标题字距 `-0.03em`，使用 `text-balance`；正文交给 `Inter Variable`，行宽 `54–68ch`，行高 1.6–1.7。
- **文学性瞬间**：`Instrument Serif` 斜体（自托管 400 normal/italic）用于英文标题、歌单题签、数字与周杰伦金句；中文衬线回退 `Songti SC / STSong / SimSun`，H1 第二行用衬线斜体营造唱片封套感。
- **数据 / 代码**：`JetBrains Mono Variable`，仅用于真实数据、开关计数、年份、技术标签与时间区间，强制 `tabular-nums`。

## 4. 组件语汇（Component Primitives）
- **Liquid Glass Tabs（`LiquidNav`）**：`liquid-glass-surfaces` + WebGL2；把首屏 `<section>` 的夜航 canvas 作为 backdrop 采样。`tabWidth = min(92, floor((vw-44)/5))`，`height = min(64, tabWidth)`；aria `tablist/tab`、方向键与拖拽由库内置，`focus-visible` 为 2px 瓷白内描边。筛选条复用同一组件，采样独立的 filter scene canvas。
- **Glass Switchboard（`GlassSwitchboard`）**：57×9（桌面）/ 51×9 / 45×9 玻璃胶囊开关点阵，拼出 `WILDBLUE` 或 `AI STACK`；支持点按、按住拖拽、触屏拖动、波浪扫描、反相、复原。开态为瓷白高光胶囊 + 深海底色拨片，关态为半透玻璃槽。键盘采用 roving tabindex（全点阵仅 1 个 Tab 停靠），方向键 / Home / End 移动，Enter / Space 切换。
- **Vinyl Player（`VinylPlayer`）**：CSS 沟槽 + 旋转黑胶 + 唱片标签 + 唱臂 SVG + 玻璃封套。26s 线性旋转，暂停按钮始终可见；`prefers-reduced-motion` 下不自动旋转；指针移动带来 ≤9° 的倾斜（reduced 下禁用）。标签含 `SIDE A / WildBlue / 2026 · 33⅓`。
- **Jay's Chapter List**：4 条 `<a href="#section">` 歌名章节（夜的第七章→作品墙、最伟大的作品→项目、一路向北→履历、稻香→联系），点击同步 `Now Spinning` 与唱片机显示；无音频。
- **3D Scroll Walls**：保留左右弧面 Motion 滚动视差；壁面改为深色玻璃卡片（`.wall-card`）并叠 `.wall-lens` 两侧模糊折射带；中心为唱片沟槽环 `.wall-rings`；暂停按钮控制 `.wall-paused`。
- **Project Gallery**：纸面展馆 + 液态玻璃筛选条 + RelayFlow 深色旗舰展台 + 非对称纸面卡片（软阴影单一层级，无边框叠重影）；hover 有 sheen 扫光与 1px 上浮。
- **Project Dialog**：原生 `<dialog closedby="any">`；外壳为夜航深海玻璃框，内容为瓷纸 `.on-paper` 内页；保留实机截图 / 在线实时预览 tabs、Esc / 遮罩关闭与顶层进出场动画。
- **Floating Dock（`.floating-dock`）**：滚动超过 55% 视口后出现的液态玻璃胶囊，包含顶部 / 作品 / 履历 / GitHub / 掘金 / 联系。
- **Contact**：夜色页脚 + 玻璃收束；GitHub / 掘金 / 邮件三行为真实玻璃胶囊链接（无装饰性假开关）；`哎哟，不错哦。` 作为 aria-hidden 的装饰签语。

## 5. 布局与响应式（Layout & Rhythm）
- 首屏 `min-h-[100svh]`：顶部品牌 + 液态玻璃导航；左 7 列文案与歌单、右 5 列玻璃唱片机；底部横向玻璃点阵带。1440×900 下一屏包含以上全部。移动端顺序为文案/CTA → 250px 唱片机 → 歌单 → 点阵，390×844 首屏内完整呈现唱片。
- 作品墙：桌面 3 列弧面墙 + 中心宣言（最小 680px 高）；移动端切换为横向 snap 滑动带（卡片宽 262–310px）。
- 项目馆：`1` 个旗舰主展 + 12 列非对称画廊（7/5 与 5/7 交错）；移动端单列。
- 履历：纸面编辑内页；3 列纸面指标 + 3/5 分栏模块；移动端 3 列指标保留、模块单列。
- 间距：区块 `py-24 sm:py-32`；标题上留白 > 下留白；卡片圆角 16–32px，小控件使用胶囊。
- 断点：`<640` 手机、`640–1079` 平板、`≥1080` 桌面（玻璃 tabs 的宽度与高度随视口公式计算，移动 390px 下筛选条 348px 正好适配）。

## 6. 动效（Motion）
- 两个动效方向：**Motion (`motion/react`)** 负责滚动视差、逐词亮起与入场；**CSS** 负责唱片旋转（26s）、墙漂移（34/38s）、sheen（760ms）与液态玻璃 tabs 的弹簧 lens（库内）。
- 一个签名时刻：首屏玻璃 tabs 在夜航 canvas 上真实折射 + 唱片机旋转/暂停；其余动效保持克制。
- `prefers-reduced-motion: reduce`：关闭 Lenis、唱片/墙自动旋转、指针倾斜、平滑滚动；保留内容与按钮状态。
- 持续动画都有可见暂停/继续控制（唱片按钮、作品墙按钮），满足 WCAG 2.2.2。

## 7. 可访问性与细节（Do & Don't）
- **Do**：所有图片注明宽高；首屏 LCP 图 `fetchPriority="high"`、其余 `loading="lazy"`；纸面 `on-paper` 使用 `--color-sage-deep` 对焦环；深色 `on-night` 使用瓷白对焦环；自定义 `::selection`、滚动条与 caret。
- **Do**：正文/小字对比度经 WCAG 计算——深色上至少 `text-mist/65` 或 `text-salt/70`，纸面小字用 `text-ink-muted` 或 `text-ember-ink`。
- **Don't**：不给标题加英文 kicker；不在正文卡片上滥用 `backdrop-filter`；不嵌套卡片；不使用未授权周杰伦音频/专辑封面/歌词；不出现真名。

## 8. 文件地图（Agent Notes）
- 视觉 tokens 与全部玻璃/唱片/墙/弹窗 CSS：`src/index.css`
- 首屏与场景 painter：`src/components/GlassHero.tsx`
- WebGL2 液态玻璃 tabs：`src/components/LiquidNav.tsx`
- 黑胶唱片机：`src/components/VinylPlayer.tsx`
- 玻璃点阵开关：`src/components/GlassSwitchboard.tsx`
- 作品墙 / 项目馆 / 履历 / 页脚 / 弹窗：`src/components/ScrollWallsShowcase.tsx`、`ProjectGallery.tsx`、`ExperienceAndCraft.tsx`、`ContactSwitchFooter.tsx`、`ProjectDialog.tsx`
- 项目与履历真源：`src/data/portfolio.ts`；真实截图：`public/shots/*.webp`
- 每次视觉改动后：`pnpm run build`、`pnpm run lint` 必须通过；用 ego-browser 在 1440×900 与 390×844 验收，不新增测试文件。

## 9. 资产出处（Provenance）
- 所有项目截图均为各项目最新生产构建的真实运行画面（WebP，位于 `public/shots/`），非生成图。
- 夜航场景、唱片沟槽、玻璃高光与墙环均由 CSS / Canvas2D / SVG 代码实时绘制，无需新增位图资产。
- 新增依赖：`liquid-glass-surfaces@0.1.0-rc.2`（Apache-2.0）、`@fontsource/instrument-serif`（OFL）；字体与图标均为自托管或 `lucide-react`。
