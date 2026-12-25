import { useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowUpRight, ExternalLink, Layers, Star } from 'lucide-react'
import { GitHubMark } from './GitHubMark'
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolio'

interface ProjectGalleryProps {
  onSelectProject: (project: ProjectItem) => void
}

const CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: '全部作品' },
  { id: 'ai-agent', label: 'AI 与 Agent' },
  { id: 'frontend', label: '前端与图形交互' },
  { id: 'fullstack', label: '全栈系统' },
]

export function ProjectGallery({ onSelectProject }: ProjectGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all')

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS
    return PROJECTS.filter((p) => p.category === activeCategory)
  }, [activeCategory])

  const featured = filtered.find((p) => p.featured)
  const rest = filtered.filter((p) => p !== featured)

  return (
    <section id="projects" className="mx-auto max-w-[1640px] px-5 py-24 sm:px-8 lg:px-12 sm:py-32" aria-label="精选项目陈列馆">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-balance text-ink sm:text-5xl">
            精选项目与开源仓库
          </h2>
          <p className="mt-3 max-w-[60ch] text-[15px] leading-relaxed text-ink-2">
            全部来自真实开发交付与 GitHub 公开仓库（已剔除 Fork 与练习代码）。配图均已替换为最新生产构建的真实运行画面，点开卡片可查看架构细节、实机截图或直接内嵌预览在线站点。
          </p>
        </div>

        {/* Elastic filter pills */}
        <div
          role="tablist"
          aria-label="按技术方向筛选作品"
          className="inline-flex flex-wrap items-center gap-1 rounded-full border border-line bg-surface p-1"
        >
          {CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.id
            const count =
              cat.id === 'all'
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === cat.id).length
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(cat.id)}
                className={[
                  'relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors',
                  isSelected ? 'text-white' : 'text-ink-2 hover:text-ink',
                ].join(' ')}
              >
                {isSelected && (
                  <motion.span
                    layoutId="gallery-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-cobalt"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  {cat.label}
                  <span
                    className={[
                      'font-mono text-xs tabular-nums',
                      isSelected ? 'text-cobalt-tint' : 'text-ink-muted',
                    ].join(' ')}
                  >
                    {count}
                  </span>
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Featured 12-column flagship showcase */}
      {featured && (
        <article className="mt-12 overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-200 hover:border-cobalt">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <button
              type="button"
              onClick={() => onSelectProject(featured)}
              className="group relative flex items-center justify-center overflow-hidden bg-[#ECEEF2] p-4 text-left sm:p-6 lg:col-span-7"
            >
              <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-line bg-surface">
                <img
                  src={featured.image}
                  alt={featured.imageAlt}
                  width={1280}
                  height={800}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </div>
              <span className="absolute top-6 left-6 inline-flex items-center gap-1.5 rounded-full bg-ink/85 px-3 py-1 font-mono text-xs text-white backdrop-blur-sm sm:top-8 sm:left-8">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                主展旗舰 · {featured.year}
              </span>
            </button>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-live-soft px-2.5 py-1 font-medium text-live">
                    <span className="h-1.5 w-1.5 rounded-full bg-live" aria-hidden="true" />
                    {featured.statusLabel}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl">
                  {featured.name}
                  <span className="mt-1 block text-base font-normal text-ink-muted">
                    {featured.cnName}
                  </span>
                </h3>

                <p className="mt-4 text-[15px] leading-relaxed text-ink-2">{featured.summary}</p>

                <ul className="mt-5 space-y-2 text-sm text-ink-2">
                  {featured.highlights.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt"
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
                      className="rounded-full border border-line bg-canvas px-2.5 py-1 font-mono text-xs text-ink-2"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-5">
                <button
                  type="button"
                  onClick={() => onSelectProject(featured)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-cobalt px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-cobalt-deep"
                >
                  查看架构拆解
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
                {featured.repoUrl && (
                  <a
                    href={featured.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm font-medium text-ink no-underline transition-colors hover:border-cobalt hover:text-cobalt"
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

      {/* Asymmetric editorial project grid (breaks uniform icon+title+text grids) */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12">
        {rest.map((project, index) => {
          // Alternating 7/5 and 5/7 rhythm on desktop for editorial pacing
          const rowPair = Math.floor(index / 2)
          const isWide = rowPair % 2 === 0 ? index % 2 === 0 : index % 2 === 1
          const colSpanClass =
            rest.length === 1
              ? 'md:col-span-12'
              : isWide
                ? 'md:col-span-7'
                : 'md:col-span-5'

          return (
            <article
              key={project.id}
              className={[
                colSpanClass,
                'group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-200 hover:border-cobalt',
              ].join(' ')}
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="relative block w-full overflow-hidden bg-[#ECEEF2] text-left"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    width={1280}
                    height={800}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                  <span
                    className={[
                      'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium backdrop-blur-sm',
                      project.liveUrl
                        ? 'bg-surface/92 text-live'
                        : 'bg-surface/92 text-ink-2',
                    ].join(' ')}
                  >
                    {project.liveUrl && (
                      <span className="h-1.5 w-1.5 rounded-full bg-live" aria-hidden="true" />
                    )}
                    {project.statusLabel}
                  </span>
                </div>
                {typeof project.stars === 'number' && project.stars > 0 && (
                  <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1 rounded-full bg-ink/85 px-2.5 py-1 font-mono text-xs tabular-nums text-white backdrop-blur-sm">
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
                        className="rounded-full border border-line bg-canvas px-2.5 py-0.5 font-mono text-[11px] text-ink-2"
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
                    className="inline-flex items-center gap-1 text-sm font-medium text-cobalt transition-colors hover:text-cobalt-deep"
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
                        className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1 text-xs font-medium text-ink no-underline transition-colors hover:border-cobalt hover:text-cobalt"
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
                        className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1 text-xs font-medium text-ink-2 no-underline transition-colors hover:border-ink hover:text-ink"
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
    </section>
  )
}
