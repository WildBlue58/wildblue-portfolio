import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowUpRight, ExternalLink, Layers, Star } from 'lucide-react'
import { GitHubMark } from './GitHubMark'
import { LiquidNav } from './LiquidNav'
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolio'

interface ProjectGalleryProps {
  onSelectProject: (project: ProjectItem) => void
}

const CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: '全部作品' },
  { id: 'ai-agent', label: 'AI 与 Agent' },
  { id: 'frontend', label: '前端交互' },
  { id: 'fullstack', label: '全栈系统' },
]

const CATEGORY_LABELS = CATEGORIES.map((category) => category.label)

function paintFilterScene(canvas: HTMLCanvasElement, width: number, height: number) {
  const w = Math.max(1, Math.round(width))
  const h = Math.max(1, Math.round(height))
  if (canvas.width !== w) canvas.width = w
  if (canvas.height !== h) canvas.height = h

  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.clearRect(0, 0, w, h)

  const base = ctx.createLinearGradient(0, 0, w, h)
  base.addColorStop(0, '#08202a')
  base.addColorStop(0.55, '#12343d')
  base.addColorStop(1, '#0a1b21')
  ctx.fillStyle = base
  ctx.fillRect(0, 0, w, h)

  const glowOne = ctx.createRadialGradient(w * 0.18, h * 0.3, 0, w * 0.18, h * 0.3, w * 0.55)
  glowOne.addColorStop(0, 'rgba(199, 228, 229, 0.38)')
  glowOne.addColorStop(1, 'rgba(6, 22, 28, 0)')
  ctx.fillStyle = glowOne
  ctx.fillRect(0, 0, w, h)

  const glowTwo = ctx.createRadialGradient(w * 0.85, h * 0.8, 0, w * 0.85, h * 0.8, w * 0.62)
  glowTwo.addColorStop(0, 'rgba(85, 123, 121, 0.75)')
  glowTwo.addColorStop(1, 'rgba(6, 22, 28, 0)')
  ctx.fillStyle = glowTwo
  ctx.fillRect(0, 0, w, h)

  ctx.strokeStyle = 'rgba(228, 239, 235, 0.16)'
  ctx.lineWidth = Math.max(1, h * 0.008)
  for (const ratio of [0.35, 0.55, 0.8]) {
    ctx.beginPath()
    ctx.ellipse(w * 0.78, h * 0.5, w * ratio, h * ratio * 0.75, -0.25, 0, Math.PI * 2)
    ctx.stroke()
  }
}

function filterSizeForViewport() {
  if (typeof window === 'undefined') return { height: 64, tabWidth: 118 }
  const tabWidth = Math.min(118, Math.max(60, Math.floor((window.innerWidth - 56) / 4)))
  return { height: Math.min(64, tabWidth), tabWidth }
}

export function ProjectGallery({ onSelectProject }: ProjectGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all')
  const [filterSize, setFilterSize] = useState(filterSizeForViewport)
  const filterSceneRef = useRef<HTMLDivElement>(null)
  const filterCanvasRef = useRef<HTMLCanvasElement>(null)

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS
    return PROJECTS.filter((project) => project.category === activeCategory)
  }, [activeCategory])

  const featured = filtered.find((project) => project.featured)
  const rest = filtered.filter((project) => project !== featured)
  const activeIndex = Math.max(
    0,
    CATEGORIES.findIndex((category) => category.id === activeCategory),
  )

  const renderFilterScene = useCallback((width: number, height: number) => {
    const canvas = filterCanvasRef.current
    if (canvas) paintFilterScene(canvas, width, height)
    return canvas as HTMLCanvasElement
  }, [])

  useEffect(() => {
    const scene = filterSceneRef.current
    const canvas = filterCanvasRef.current
    if (!scene || !canvas) return

    const paint = () => {
      const rect = scene.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      paintFilterScene(canvas, Math.round(rect.width * dpr), Math.round(rect.height * dpr))
    }
    paint()
    const observer = new ResizeObserver(paint)
    observer.observe(scene)

    const onResize = () => setFilterSize(filterSizeForViewport())
    window.addEventListener('resize', onResize, { passive: true })
    void document.fonts?.ready.then(paint)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', onResize)
    }
  }, [])

  const handleFilterSelect = (index: number) => {
    const next = CATEGORIES[index]
    if (next) setActiveCategory(next.id)
  }

  return (
    <section
      id="projects"
      className="on-paper relative overflow-hidden bg-porcelain py-24 text-ink sm:py-32"
      aria-label="精选项目陈列馆"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(199,228,229,0.55),transparent_68%)] opacity-70"
      />

      <div className="relative mx-auto max-w-[1640px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-balance text-ink sm:text-5xl lg:text-6xl">
              最伟大的作品
              <span className="mt-1 block font-serif text-[0.64em] leading-[1.05] font-normal tracking-[-0.01em] text-sage-deep italic sm:mt-2">
                The Greatest Works
              </span>
            </h2>
            <p className="mt-4 max-w-[62ch] text-[15px] leading-relaxed text-ink-2">
              精选项目与开源仓库，全部来自真实开发交付与 GitHub
              公开仓库（已剔除 Fork 与练习代码）。配图均已替换为最新生产构建的真实运行画面，点开卡片可查看架构细节、实机截图或直接内嵌预览在线站点。
            </p>
            <p className="mt-2 text-xs text-ink-muted">标题致敬周杰伦《最伟大的作品》。</p>
          </div>

          <div
            ref={filterSceneRef}
            className="filter-scene relative self-start overflow-hidden rounded-full p-1 shadow-[0_22px_44px_-26px_rgba(6,22,28,0.65)] lg:self-end"
          >
            <canvas
              ref={filterCanvasRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            />
            <div className="relative">
              <LiquidNav
                labels={CATEGORY_LABELS}
                selected={activeIndex}
                onSelect={handleFilterSelect}
                sceneRef={filterSceneRef}
                renderScene={renderFilterScene}
                height={filterSize.height}
                tabWidth={filterSize.tabWidth}
                ariaLabel="按技术方向筛选作品"
              />
            </div>
          </div>
        </div>

        {/* Featured RelayFlow stage */}
        {featured && (
          <article className="mt-12 overflow-hidden rounded-[2rem] bg-[linear-gradient(140deg,#0a222a_0%,#0b252d_52%,#12343d_100%)] text-porcelain shadow-[0_36px_70px_-36px_rgba(6,22,28,0.7)]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <button
                type="button"
                onClick={() => onSelectProject(featured)}
                className="group relative flex items-center justify-center p-4 text-left sm:p-6 lg:col-span-7"
                aria-label={`查看主展旗舰 ${featured.name}`}
              >
                <div className="sheen relative aspect-[16/10] w-full overflow-hidden rounded-[1.25rem] bg-night-2 shadow-[0_24px_46px_-24px_rgba(0,0,0,0.85)]">
                  <img
                    src={featured.image}
                    alt={featured.imageAlt}
                    width={1280}
                    height={800}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />
                </div>
                <span className="glass-chip absolute top-7 left-7 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] text-salt/85 sm:top-9 sm:left-9">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  主展旗舰 · {featured.year}
                </span>
              </button>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.07] px-2.5 py-1 font-medium text-mint shadow-[inset_0_0_0_1px_rgba(143,216,199,0.16)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-mint" aria-hidden="true" />
                      {featured.statusLabel}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em] text-porcelain sm:text-3xl">
                    {featured.name}
                    <span className="mt-1 block text-base font-normal text-mist/65">
                      {featured.cnName}
                    </span>
                  </h3>

                  <p className="mt-4 text-[15px] leading-relaxed text-salt/70">{featured.summary}</p>

                  <ul className="mt-5 space-y-2 text-sm text-salt/70">
                    {featured.highlights.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ember"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {featured.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-white/[0.05] px-2.5 py-1 font-mono text-[11px] text-salt/65"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={() => onSelectProject(featured)}
                    className="sheen inline-flex items-center gap-1.5 rounded-full bg-porcelain px-4 py-2 text-sm font-semibold text-night transition-colors hover:bg-white"
                  >
                    查看架构拆解
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  {featured.repoUrl && (
                    <a
                      href={featured.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-porcelain no-underline shadow-[inset_0_0_0_1px_rgba(228,239,235,0.22)] transition-colors hover:bg-white/10"
                    >
                      <GitHubMark className="h-4 w-4" />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        )}

        {/* Asymmetric paper gallery */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12">
          {rest.map((project, index) => {
            const rowPair = Math.floor(index / 2)
            const isWide = rowPair % 2 === 0 ? index % 2 === 0 : index % 2 === 1
            const colSpanClass =
              rest.length === 1 ? 'md:col-span-12' : isWide ? 'md:col-span-7' : 'md:col-span-5'

            return (
              <article
                key={project.id}
                className={[
                  colSpanClass,
                  'group flex flex-col overflow-hidden rounded-[1.5rem] bg-surface shadow-[0_1px_2px_rgba(32,41,41,0.05),0_22px_42px_-30px_rgba(32,41,41,0.5)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_2px_4px_rgba(32,41,41,0.05),0_28px_50px_-26px_rgba(32,41,41,0.55)]',
                ].join(' ')}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="sheen relative block w-full overflow-hidden bg-[#e6ebe8] text-left"
                  aria-label={`查看 ${project.name} · ${project.cnName}`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      width={1280}
                      height={800}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                    <span
                      className={[
                        'inline-flex items-center gap-1.5 rounded-full bg-porcelain/90 px-2.5 py-1 text-xs font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-sm',
                        project.liveUrl ? 'text-live' : 'text-ink-2',
                      ].join(' ')}
                    >
                      {project.liveUrl && (
                        <span className="h-1.5 w-1.5 rounded-full bg-live" aria-hidden="true" />
                      )}
                      {project.statusLabel}
                    </span>
                  </div>
                  {typeof project.stars === 'number' && project.stars > 0 && (
                    <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1 rounded-full bg-night/80 px-2.5 py-1 font-mono text-xs tabular-nums text-porcelain">
                      <Star className="h-3 w-3 fill-current" aria-hidden="true" />
                      {project.stars}
                    </span>
                  )}
                </button>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">
                        {project.name}
                      </h3>
                      <span className="font-mono text-xs tabular-nums text-ink-muted">
                        {project.year}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm text-ink-muted">{project.cnName}</p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-2">{project.tagline}</p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-porcelain px-2.5 py-0.5 font-mono text-[11px] text-ink-2"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-sea transition-colors hover:text-ink"
                    >
                      阅读案例详情
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <div className="flex items-center gap-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium text-ink no-underline shadow-[inset_0_0_0_1px_rgba(32,41,41,0.14)] transition-colors hover:bg-sea hover:text-porcelain"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          在线体验
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium text-ink-2 no-underline shadow-[inset_0_0_0_1px_rgba(32,41,41,0.12)] transition-colors hover:bg-ink hover:text-porcelain"
                        >
                          <GitHubMark className="h-3.5 w-3.5" />
                          源码
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        {filtered.length === 0 && (
          <div className="mt-12 rounded-[1.5rem] bg-surface px-6 py-14 text-center">
            <p className="font-serif text-2xl text-ink italic">Nothing on this shelf yet.</p>
            <p className="mt-2 text-sm text-ink-2">这个方向暂时还没有公开作品，试试其他分类。</p>
          </div>
        )}
      </div>
    </section>
  )
}
