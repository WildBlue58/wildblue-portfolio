import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDownRight } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import { GitHubMark } from './GitHubMark'
import { GlassSwitchboard } from './GlassSwitchboard'
import { LiquidNav } from './LiquidNav'
import { VinylPlayer } from './VinylPlayer'

const NAV_ITEMS = [
  { id: 'top', label: '首页' },
  { id: 'wall', label: '作品墙' },
  { id: 'projects', label: '精选' },
  { id: 'experience', label: '履历' },
  { id: 'contact', label: '联系' },
] as const

const NAV_LABELS = NAV_ITEMS.map((item) => item.label)

const TRACKS = [
  { side: 'A1', song: '夜的第七章', section: 'wall', sectionLabel: '作品墙' },
  { side: 'A2', song: '最伟大的作品', section: 'projects', sectionLabel: '精选项目' },
  { side: 'A3', song: '一路向北', section: 'experience', sectionLabel: '实习履历' },
  { side: 'A4', song: '稻香', section: 'contact', sectionLabel: '聊聊机会' },
] as const

const SECTION_TO_TRACK: Record<string, number> = {
  wall: 0,
  projects: 1,
  experience: 2,
  contact: 3,
}

function paintHeroScene(canvas: HTMLCanvasElement, width: number, height: number) {
  const w = Math.max(1, Math.round(width))
  const h = Math.max(1, Math.round(height))
  if (canvas.width !== w) canvas.width = w
  if (canvas.height !== h) canvas.height = h

  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.clearRect(0, 0, w, h)

  const base = ctx.createLinearGradient(0, 0, w * 0.15, h)
  base.addColorStop(0, '#041117')
  base.addColorStop(0.42, '#08212a')
  base.addColorStop(0.78, '#0d2c34')
  base.addColorStop(1, '#071b22')
  ctx.fillStyle = base
  ctx.fillRect(0, 0, w, h)

  const moonX = w * 0.82
  const moonY = h * 0.22
  const moon = ctx.createRadialGradient(moonX, moonY, 0, moonX, moonY, Math.max(w, h) * 0.5)
  moon.addColorStop(0, 'rgba(228, 239, 235, 0.34)')
  moon.addColorStop(0.18, 'rgba(199, 228, 229, 0.16)')
  moon.addColorStop(0.52, 'rgba(85, 123, 121, 0.1)')
  moon.addColorStop(1, 'rgba(6, 22, 28, 0)')
  ctx.fillStyle = moon
  ctx.fillRect(0, 0, w, h)

  const pool = ctx.createRadialGradient(w * 0.2, h * 0.18, 0, w * 0.2, h * 0.18, w * 0.42)
  pool.addColorStop(0, 'rgba(85, 123, 121, 0.36)')
  pool.addColorStop(1, 'rgba(6, 22, 28, 0)')
  ctx.fillStyle = pool
  ctx.fillRect(0, 0, w, h)

  const seaGlow = ctx.createRadialGradient(w * 0.62, h * 0.86, 0, w * 0.62, h * 0.86, w * 0.46)
  seaGlow.addColorStop(0, 'rgba(37, 65, 74, 0.64)')
  seaGlow.addColorStop(1, 'rgba(6, 22, 28, 0)')
  ctx.fillStyle = seaGlow
  ctx.fillRect(0, 0, w, h)

  // Groove-like orbital arcs echo the vinyl record
  ctx.save()
  ctx.strokeStyle = 'rgba(199, 228, 229, 0.14)'
  ctx.lineWidth = Math.max(1, h * 0.0012)
  for (const ratio of [0.32, 0.46, 0.62, 0.8]) {
    ctx.beginPath()
    ctx.ellipse(w * 0.75, h * 0.46, w * ratio, h * ratio * 0.62, -0.42, 0, Math.PI * 2)
    ctx.stroke()
  }
  ctx.restore()

  // Moonlight beam
  const beam = ctx.createLinearGradient(w * 0.92, 0, w * 0.36, h)
  beam.addColorStop(0, 'rgba(228, 239, 235, 0.11)')
  beam.addColorStop(0.5, 'rgba(228, 239, 235, 0.03)')
  beam.addColorStop(1, 'rgba(228, 239, 235, 0)')
  ctx.save()
  ctx.beginPath()
  ctx.moveTo(w * 0.72, 0)
  ctx.lineTo(w, 0)
  ctx.lineTo(w * 0.55, h)
  ctx.lineTo(w * 0.3, h)
  ctx.closePath()
  ctx.fillStyle = beam
  ctx.fill()
  ctx.restore()

  // Horizon depth
  const horizon = ctx.createLinearGradient(0, h * 0.74, 0, h)
  horizon.addColorStop(0, 'rgba(37, 65, 74, 0)')
  horizon.addColorStop(1, 'rgba(37, 65, 74, 0.7)')
  ctx.fillStyle = horizon
  ctx.fillRect(0, h * 0.74, w, h * 0.26)

  // Faint oversized serif type
  ctx.save()
  ctx.globalAlpha = 0.07
  ctx.fillStyle = '#E4EFEB'
  ctx.font = `italic ${Math.round(h * 0.31)}px "Instrument Serif", Georgia, serif`
  ctx.fillText('The Greatest', w * 0.035, h * 0.93)
  ctx.restore()
}

function navSizeForViewport() {
  if (typeof window === 'undefined') return { height: 64, tabWidth: 92 }
  const tabWidth = Math.min(92, Math.max(58, Math.floor((window.innerWidth - 44) / 5)))
  return { height: Math.min(64, tabWidth), tabWidth }
}

function ChapterList({
  activeTrack,
  onSelect,
  className,
}: {
  activeTrack: number
  onSelect: (index: number) => void
  className?: string
}) {
  return (
    <div className={className}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="font-serif text-xl leading-none text-mist italic">
          Jay&apos;s chapter list
        </p>
        <p className="text-[10px] tracking-[0.06em] text-mist/65">
          点歌名跳章节 · 致敬周杰伦，无音频
        </p>
      </div>
      <div className="mt-2 grid grid-cols-1 gap-x-5 sm:grid-cols-2">
        {TRACKS.map((track, index) => {
          const isActive = index === activeTrack
          return (
            <a
              key={track.side}
              href={`#${track.section}`}
              onClick={() => onSelect(index)}
              className={[
                'group/track flex items-center gap-2.5 border-b py-2.5 text-left no-underline transition-colors',
                isActive
                  ? 'border-ember/60 text-porcelain'
                  : 'border-white/10 text-salt/70 hover:border-white/30 hover:text-porcelain',
              ].join(' ')}
            >
              <span className="font-mono text-[10px] tabular-nums text-ember-soft/80">
                {track.side}
              </span>
              <span className="font-serif text-lg leading-none italic">《{track.song}》</span>
              <span className="ml-auto flex items-center gap-1 text-[11px] text-mist/65">
                {track.sectionLabel}
                <ArrowDownRight
                  className="h-3.5 w-3.5 transition-transform group-hover/track:translate-x-0.5 group-hover/track:translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </a>
          )
        })}
      </div>
    </div>
  )
}

export function GlassHero() {
  const sceneRef = useRef<HTMLElement>(null)
  const sceneCanvasRef = useRef<HTMLCanvasElement>(null)
  const [activeSection, setActiveSection] = useState(0)
  const [activeTrack, setActiveTrack] = useState(1)
  const [navSize, setNavSize] = useState(navSizeForViewport)

  const renderScene = useCallback((width: number, height: number) => {
    const canvas = sceneCanvasRef.current
    if (canvas) paintHeroScene(canvas, width, height)
    return canvas as HTMLCanvasElement
  }, [])

  useEffect(() => {
    const scene = sceneRef.current
    const canvas = sceneCanvasRef.current
    if (!scene || !canvas) return

    const paint = () => {
      const rect = scene.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      paintHeroScene(canvas, Math.round(rect.width * dpr), Math.round(rect.height * dpr))
    }
    paint()
    const observer = new ResizeObserver(paint)
    observer.observe(scene)

    const onResize = () => setNavSize(navSizeForViewport())
    window.addEventListener('resize', onResize, { passive: true })

    void document.fonts?.ready.then(paint)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', onResize)
    }
  }, [])

  useEffect(() => {
    const targets = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (element): element is HTMLElement => Boolean(element),
    )
    if (!targets.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const index = NAV_ITEMS.findIndex((item) => item.id === entry.target.id)
          if (index >= 0) setActiveSection(index)
          const trackIndex = SECTION_TO_TRACK[entry.target.id]
          if (trackIndex !== undefined) setActiveTrack(trackIndex)
        }
      },
      { rootMargin: '-42% 0px -50% 0px', threshold: 0 },
    )
    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [])

  const handleNavSelect = useCallback((index: number) => {
    setActiveSection(index)
    const id = NAV_ITEMS[index]?.id
    if (!id) return
    const target = document.getElementById(id)
    if (!target) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    const trackIndex = SECTION_TO_TRACK[id]
    if (trackIndex !== undefined) setActiveTrack(trackIndex)
  }, [])

  return (
    <section
      id="top"
      ref={sceneRef}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-night text-porcelain"
      aria-label="WildBlue 夜航玻璃唱片室首屏"
    >
      <canvas
        ref={sceneCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full"
      />
      <div
        aria-hidden="true"
        className="hero-vignette pointer-events-none absolute inset-0 -z-10"
      />
      <div
        aria-hidden="true"
        className="hero-aurora pointer-events-none absolute -top-1/3 -left-1/4 -z-10 h-[70svh] w-[70vw] rounded-full opacity-60"
      />

      <header className="relative z-30 mx-auto flex w-full max-w-[1640px] flex-col gap-4 px-5 pt-4 sm:px-8 sm:pt-5 lg:flex-row lg:items-center lg:justify-between lg:px-12">
        <a
          href="#top"
          className="group inline-flex items-center gap-3 self-start text-sm font-medium tracking-tight text-porcelain no-underline"
        >
          <span
            aria-hidden="true"
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-night-2 shadow-[inset_0_0_0_1px_rgba(228,239,235,0.18)]"
          >
            <span className="block h-6 w-6 rounded-full bg-[repeating-radial-gradient(circle,rgba(228,239,235,0.2)_0_0.5px,transparent_0.5px_2px),radial-gradient(circle_at_35%_30%,#2f454c,#081013_70%)] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)] transition-transform duration-700 group-hover:rotate-180" />
            <span className="absolute h-2 w-2 rounded-full bg-ember" />
          </span>
          <span className="font-display text-base font-semibold">
            {PROFILE.handle}
            <span className="ml-2 hidden font-mono text-[10px] font-normal tracking-[0.18em] text-mist/65 uppercase sm:inline">
              Side A · 2026
            </span>
          </span>
        </a>

        <div className="self-start lg:self-auto">
          <LiquidNav
            labels={NAV_LABELS}
            selected={activeSection}
            onSelect={handleNavSelect}
            sceneRef={sceneRef}
            renderScene={renderScene}
            height={navSize.height}
            tabWidth={navSize.tabWidth}
            ariaLabel="主导航"
          />
        </div>
      </header>

      <div className="relative z-10 mx-auto grid w-full max-w-[1640px] flex-1 grid-cols-1 items-center gap-7 px-5 py-6 sm:gap-10 sm:px-8 sm:py-9 lg:grid-cols-12 lg:gap-6 lg:px-12 lg:py-4">
        <div className="lg:col-span-7">
          <p className="glass-chip inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] text-salt/85 sm:px-3.5 sm:text-xs">
            <span
              className="h-1.5 w-1.5 rounded-full bg-mint shadow-[0_0_0_3px_rgba(143,216,199,0.16)]"
              aria-hidden="true"
            />
            {PROFILE.availability}
          </p>

          <h1 className="mt-4 max-w-[19ch] font-display text-[clamp(2.05rem,3.95vw,3.7rem)] leading-[1.04] font-semibold tracking-[-0.03em] text-balance text-porcelain sm:mt-5">
            AI 全栈与前端交互工程师。
            <span className="mt-1 block font-serif text-[0.92em] leading-[1.08] font-normal tracking-[-0.015em] text-mist italic">
              每个状态，都经得起实机验收。
            </span>
          </h1>

          <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-salt/75 sm:mt-5 sm:text-[15px] md:text-base">
            WildBlue · 腾讯光子、节升 MES、KongPaper 三段全栈实习；专注可恢复 Agent
            工作流、低延迟前端架构与真机可玩作品。
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-6">
            <a
              href="#projects"
              className="sheen inline-flex items-center gap-1.5 rounded-full bg-porcelain px-4 py-2.5 text-sm font-semibold text-night no-underline transition-transform duration-300 hover:-translate-y-0.5 hover:bg-white sm:px-5 sm:py-3"
            >
              浏览全部作品
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="glass-chip inline-flex items-center gap-2 rounded-full px-3.5 py-2.5 text-sm font-medium text-porcelain no-underline transition-colors hover:bg-white/10 sm:px-4 sm:py-3"
            >
              <GitHubMark className="h-4 w-4" />
              GitHub 主页
            </a>
          </div>

          <ChapterList
            activeTrack={activeTrack}
            onSelect={setActiveTrack}
            className="mt-7 hidden max-w-[560px] lg:block"
          />
        </div>

        <div className="flex flex-col items-center gap-2 sm:gap-3 lg:col-span-5">
          <VinylPlayer track={TRACKS[activeTrack]} />
          <p className="hidden text-center text-[11px] text-mist/60 sm:block lg:text-right">
            视觉唱片 · 点击可暂停旋转 · 标签只作氛围
          </p>
        </div>

        <ChapterList
          activeTrack={activeTrack}
          onSelect={setActiveTrack}
          className="max-w-[560px] lg:hidden"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1640px] border-t border-white/10 px-5 pt-3 pb-5 sm:px-8 lg:px-12">
        <GlassSwitchboard />
      </div>
    </section>
  )
}
