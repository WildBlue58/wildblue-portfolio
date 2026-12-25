import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Pause, Play } from 'lucide-react'
import { PROFILE, PROJECTS, type ProjectItem } from '../data/portfolio'

interface ScrollWallsShowcaseProps {
  onSelectProject: (project: ProjectItem) => void
}

export function ScrollWallsShowcase({ onSelectProject }: ScrollWallsShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const [paused, setPaused] = useState(false)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  // Keep lateral glide within container padding so 3D ribbon titles are never clipped.
  const leftX = useTransform(scrollYProgress, [0.15, 0.85], ['3%', '-3%'])
  const rightX = useTransform(scrollYProgress, [0.15, 0.85], ['-3%', '3%'])
  const leftRot = useTransform(scrollYProgress, [0.15, 0.85], [16, 6])
  const rightRot = useTransform(scrollYProgress, [0.15, 0.85], [-16, -6])

  const wallProjects = PROJECTS.filter((project) => project.id !== 'graphics-lab')
  const leftItems = wallProjects.slice(0, 4)
  const rightItems = wallProjects.slice(4, 8)

  const renderWallCard = (project: ProjectItem, keyPrefix: string, isPriority = false) => (
    <button
      key={`${keyPrefix}-${project.id}`}
      type="button"
      onClick={() => onSelectProject(project)}
      className="group relative block w-full overflow-hidden rounded-2xl border border-line bg-surface text-left transition-colors duration-200 hover:border-cobalt"
    >
      <div className="aspect-[16/10] w-full overflow-hidden bg-[#ECEEF2]">
        <img
          src={project.image}
          alt={project.imageAlt}
          width={1280}
          height={800}
          fetchPriority={isPriority ? 'high' : undefined}
          loading={isPriority ? undefined : 'lazy'}
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-semibold text-ink">{project.name}</p>
          <p className="truncate text-xs text-ink-muted">{project.cnName}</p>
        </div>
        <ArrowUpRight
          className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cobalt"
          aria-hidden="true"
        />
      </div>
    </button>
  )

  return (
    <section
      id="wall"
      ref={sectionRef}
      className={[
        'relative overflow-x-clip border-b border-line bg-surface py-24 sm:py-32',
        paused ? 'wall-paused' : '',
      ].join(' ')}
      aria-label="3D 弧面真机作品墙"
    >
      <div className="relative mx-auto max-w-[1640px] px-5 sm:px-8 lg:px-12">
        {/* Desktop 3D curved ribbon walls flanking the center manifesto */}
        <div className="relative grid grid-cols-1 items-center gap-10 lg:min-h-[680px] lg:grid-cols-12">
          {/* Left 3D Wall (Desktop) */}
          <div
            className="hidden h-[640px] overflow-hidden px-3 lg:col-span-3 lg:block"
            style={{
              perspective: '1100px',
              maskImage: 'linear-gradient(to bottom, transparent, black 9%, black 91%, transparent)',
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent, black 9%, black 91%, transparent)',
            }}
          >
            <motion.div
              style={
                shouldReduceMotion
                  ? { transform: 'rotateY(14deg)' }
                  : { x: leftX, rotateY: leftRot }
              }
              className="h-full origin-right"
            >
              <div className="wall-track-up flex flex-col gap-4 pb-4">
                {leftItems.map((p, i) => renderWallCard(p, 'l1', i === 0))}
                {leftItems.map((p) => renderWallCard(p, 'l2'))}
              </div>
            </motion.div>
          </div>

          {/* Center Manifesto */}
          <div className="relative z-10 flex flex-col items-center text-center lg:col-span-6 lg:px-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-canvas px-3.5 py-1.5 text-xs font-medium text-ink-2">
              <span className="h-2 w-2 rounded-full bg-live" aria-hidden="true" />
              <span>{PROFILE.availability}</span>
            </div>

            <h2 className="mt-7 max-w-[18ch] font-display text-3xl leading-[1.22] font-semibold tracking-[-0.025em] text-balance text-ink sm:text-5xl">
              {PROFILE.bioTokens.map((token, idx) => {
                const isAccent = PROFILE.accentTokens.has(token)
                return (
                  <motion.span
                    key={`${token}-${idx}`}
                    initial={shouldReduceMotion ? false : { opacity: 0.25, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 0.45, delay: idx * 0.045, ease: [0.16, 1, 0.3, 1] }}
                    className={
                      isAccent
                        ? 'mx-0.5 inline-block rounded-md bg-cobalt/10 px-1.5 text-cobalt'
                        : 'inline-block'
                    }
                  >
                    {token}
                  </motion.span>
                )
              })}
            </h2>

            <p className="mt-6 max-w-[54ch] text-[15px] leading-relaxed text-ink-2 sm:text-base">
              两侧弧面墙上全部是真实项目的最新运行实拍——从 LangGraph + FastMCP 工作流编排、浏览器端离线语音模型，到可视化低代码画布与可核对的电商数据驾驶舱，点击任一屏幕即可展开架构拆解或在线实时预览。
            </p>

            {/* Key verifiable engineering credentials (clean horizontal meta bar, not generic stat cards) */}
            <dl className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-y border-line py-4 text-sm">
              <div className="flex items-baseline gap-2">
                <dt className="text-ink-muted">在线实测</dt>
                <dd className="font-mono font-semibold tabular-nums text-ink">7 个 Vercel 活站</dd>
              </div>
              <div className="flex items-baseline gap-2">
                <dt className="text-ink-muted">大厂与产业实习</dt>
                <dd className="font-mono font-semibold tabular-nums text-ink">3 段全栈交付</dd>
              </div>
              <div className="flex items-baseline gap-2">
                <dt className="text-ink-muted">技术沉淀</dt>
                <dd className="font-mono font-semibold tabular-nums text-ink">掘金 90+ 篇</dd>
              </div>
            </dl>

            {/* Explicit Pause/Play control per WCAG 2.2.2 & Modern Web Guidance */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white no-underline transition-colors hover:bg-cobalt"
              >
                进入项目陈列馆
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="hidden items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2.5 text-xs font-medium text-ink-2 transition-colors hover:border-cobalt hover:text-cobalt lg:inline-flex"
              >
                {paused ? (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    恢复作品墙漂移
                  </>
                ) : (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    暂停作品墙漂移
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right 3D Wall (Desktop) */}
          <div
            className="hidden h-[640px] overflow-hidden px-3 lg:col-span-3 lg:block"
            style={{
              perspective: '1100px',
              maskImage: 'linear-gradient(to bottom, transparent, black 9%, black 91%, transparent)',
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent, black 9%, black 91%, transparent)',
            }}
          >
            <motion.div
              style={
                shouldReduceMotion
                  ? { transform: 'rotateY(-14deg)' }
                  : { x: rightX, rotateY: rightRot }
              }
              className="h-full origin-left"
            >
              <div className="wall-track-down flex flex-col gap-4 pb-4">
                {rightItems.map((p) => renderWallCard(p, 'r1'))}
                {rightItems.map((p) => renderWallCard(p, 'r2'))}
              </div>
            </motion.div>
          </div>

          {/* Mobile & Tablet Horizontal Showcase Ribbon (zero overflow, swipeable) */}
          <div className="mt-2 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 lg:hidden">
            {wallProjects.map((p, i) => (
              <div key={p.id} className="w-[270px] shrink-0 snap-start sm:w-[310px]">
                {renderWallCard(p, 'mob', i === 0)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
