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
      aria-label={`查看 ${project.name} · ${project.cnName}`}
      className="wall-card group relative block w-full overflow-hidden rounded-[1.35rem] p-2 text-left text-porcelain transition-[background-color,transform] duration-300 hover:-translate-y-0.5"
    >
      <div className="aspect-[16/10] w-full overflow-hidden rounded-[0.95rem] bg-night-2">
        <img
          src={project.image}
          alt={project.imageAlt}
          width={1280}
          height={800}
          fetchPriority={isPriority ? 'high' : undefined}
          loading={isPriority ? undefined : 'lazy'}
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex items-center justify-between gap-2 px-2 pt-2.5 pb-1.5">
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-semibold text-porcelain">
            {project.name}
          </p>
          <p className="truncate text-[11px] text-mist/65">{project.cnName}</p>
        </div>
        <ArrowUpRight
          className="h-4 w-4 shrink-0 text-mist/65 transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-porcelain"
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
        'relative overflow-hidden border-y border-white/10 bg-[linear-gradient(180deg,#06171d_0%,#0b242c_46%,#0a2028_100%)] py-24 text-porcelain sm:py-32',
        paused ? 'wall-paused' : '',
      ].join(' ')}
      aria-label="3D 弧面真机作品墙"
    >
      <div
        aria-hidden="true"
        className="wall-rings pointer-events-none absolute top-1/2 left-1/2 h-[980px] w-[980px] -translate-x-1/2 -translate-y-1/2 opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(199,228,229,0.11),transparent_68%)]"
      />

      <div className="relative mx-auto max-w-[1640px] px-5 sm:px-8 lg:px-12">
        <div className="relative grid grid-cols-1 items-center gap-10 lg:min-h-[680px] lg:grid-cols-12">
          {/* Left curved wall */}
          <div
            className="relative hidden h-[640px] overflow-hidden px-3 lg:col-span-3 lg:block"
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
                {leftItems.map((project, index) => renderWallCard(project, 'l1', index === 0))}
                {leftItems.map((project) => renderWallCard(project, 'l2'))}
              </div>
            </motion.div>
            <span aria-hidden="true" className="wall-lens wall-lens-left" />
          </div>

          {/* Center manifesto */}
          <div className="relative z-10 flex flex-col items-center text-center lg:col-span-6 lg:px-6">
            <p className="glass-chip inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs text-salt/85">
              <span className="h-1.5 w-1.5 rounded-full bg-mint" aria-hidden="true" />
              <span>{PROFILE.availability}</span>
            </p>

            <h2 className="mt-6 max-w-[18ch] font-display text-3xl leading-[1.22] font-semibold tracking-[-0.025em] text-balance text-porcelain sm:text-5xl">
              {PROFILE.bioTokens.map((token, index) => {
                const isAccent = PROFILE.accentTokens.has(token)
                return (
                  <motion.span
                    key={`${token}-${index}`}
                    initial={shouldReduceMotion ? false : { opacity: 0.25, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 0.45, delay: index * 0.045, ease: [0.16, 1, 0.3, 1] }}
                    className={
                      isAccent
                        ? 'mx-0.5 inline-block rounded-md bg-white/[0.08] px-1.5 text-porcelain shadow-[inset_0_-1px_0_rgba(228,239,235,0.28)]'
                        : 'inline-block'
                    }
                  >
                    {token}
                  </motion.span>
                )
              })}
            </h2>

            <p className="mt-4 font-serif text-xl text-mist/80 italic sm:text-2xl">
              Eight real builds, hung in the night.
            </p>

            <p className="mt-4 max-w-[54ch] text-[15px] leading-relaxed text-salt/70 sm:text-base">
              两侧弧面墙上全部是真实项目的最新运行实拍——从 LangGraph + FastMCP
              工作流编排、浏览器端离线语音模型，到可视化低代码画布与可核对的电商数据驾驶舱。点击任一屏幕即可展开架构拆解或在线实时预览。
            </p>

            <dl className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-y border-white/12 py-4 text-sm">
              <div className="flex items-baseline gap-2">
                <dt className="text-mist/65">在线实测</dt>
                <dd className="font-mono font-semibold tabular-nums text-porcelain">7 个 Vercel 活站</dd>
              </div>
              <div className="flex items-baseline gap-2">
                <dt className="text-mist/65">大厂与产业实习</dt>
                <dd className="font-mono font-semibold tabular-nums text-porcelain">3 段全栈交付</dd>
              </div>
              <div className="flex items-baseline gap-2">
                <dt className="text-mist/65">技术沉淀</dt>
                <dd className="font-mono font-semibold tabular-nums text-porcelain">掘金 90+ 篇</dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#projects"
                className="sheen inline-flex items-center gap-1.5 rounded-full bg-porcelain px-5 py-2.5 text-sm font-semibold text-night no-underline transition-colors hover:bg-white"
              >
                进入项目陈列馆
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setPaused((value) => !value)}
                className="glass-chip hidden items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-medium text-salt/80 transition-colors hover:bg-white/10 hover:text-porcelain lg:inline-flex"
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

          {/* Right curved wall */}
          <div
            className="relative hidden h-[640px] overflow-hidden px-3 lg:col-span-3 lg:block"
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
                {rightItems.map((project) => renderWallCard(project, 'r1'))}
                {rightItems.map((project) => renderWallCard(project, 'r2'))}
              </div>
            </motion.div>
            <span aria-hidden="true" className="wall-lens wall-lens-right" />
          </div>

          {/* Mobile & tablet ribbon */}
          <div className="mt-2 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 lg:hidden">
            {wallProjects.map((project, index) => (
              <div key={project.id} className="w-[262px] shrink-0 snap-start sm:w-[310px]">
                {renderWallCard(project, 'mob', index === 0)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
