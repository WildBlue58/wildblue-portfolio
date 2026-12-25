import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowDownRight, RotateCcw, Sparkles, Waves } from 'lucide-react'
import { buildTwoLineGrid, buildWordGrid } from '../data/switchboardFont'
import { PROFILE } from '../data/portfolio'

type PresetKey = 'wildblue' | 'aistack'

function useResponsiveGrid() {
  const [size, setSize] = useState<'desktop' | 'tablet' | 'mobile'>(() => {
    if (typeof window === 'undefined') return 'desktop'
    if (window.innerWidth < 640) return 'mobile'
    if (window.innerWidth < 1080) return 'tablet'
    return 'desktop'
  })

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth < 640) setSize('mobile')
      else if (window.innerWidth < 1080) setSize('tablet')
      else setSize('desktop')
    }
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return size
}

function makePresetCells(preset: PresetKey, size: 'desktop' | 'tablet' | 'mobile') {
  if (size === 'mobile') {
    const cols = 21
    const rows = 17
    if (preset === 'aistack') return buildTwoLineGrid('AI', 'STACK', cols, rows)
    return buildTwoLineGrid('WILD', 'BLUE', cols, rows)
  }
  if (size === 'tablet') {
    const cols = 41
    const rows = 11
    return buildWordGrid(preset === 'aistack' ? 'AI STACK' : 'WILDBLUE', cols, rows)
  }
  const cols = 45
  const rows = 11
  return buildWordGrid(preset === 'aistack' ? 'AI STACK' : 'WILDBLUE', cols, rows)
}

export function SwitchboardHero() {
  const gridSize = useResponsiveGrid()
  const [preset, setPreset] = useState<PresetKey>('wildblue')
  const baseSpec = useMemo(() => makePresetCells(preset, gridSize), [preset, gridSize])
  const specKey = `${preset}:${gridSize}`
  const [boardState, setBoardState] = useState<{ key: string; cells: boolean[]; inverted: boolean }>(() => ({
    key: specKey,
    cells: baseSpec.cells,
    inverted: false,
  }))
  const [userFlipped, setUserFlipped] = useState(0)

  const cells = boardState.key === specKey ? boardState.cells : baseSpec.cells
  const inverted = boardState.key === specKey ? boardState.inverted : false

  const paintingRef = useRef<{ active: boolean; targetState: boolean }>({
    active: false,
    targetState: true,
  })
  const waveTimersRef = useRef<number[]>([])

  useEffect(() => {
    const stopPainting = () => {
      paintingRef.current.active = false
    }
    window.addEventListener('pointerup', stopPainting)
    window.addEventListener('pointercancel', stopPainting)
    return () => {
      window.removeEventListener('pointerup', stopPainting)
      window.removeEventListener('pointercancel', stopPainting)
      waveTimersRef.current.forEach((id) => window.clearTimeout(id))
    }
  }, [])

  const applyCell = useCallback(
    (idx: number, nextValue: boolean) => {
      setBoardState((prev) => {
        const current = prev.key === specKey ? prev.cells : baseSpec.cells
        if (current[idx] === nextValue) return prev
        const copy = current.slice()
        copy[idx] = nextValue
        return { key: specKey, cells: copy, inverted: prev.key === specKey ? prev.inverted : false }
      })
      setUserFlipped((n) => n + 1)
    },
    [baseSpec.cells, specKey],
  )

  const handlePointerDown = (idx: number, e: React.PointerEvent) => {
    e.preventDefault()
    const nextValue = !cells[idx]
    paintingRef.current = { active: true, targetState: nextValue }
    applyCell(idx, nextValue)
  }

  const handlePointerEnter = (idx: number) => {
    if (!paintingRef.current.active) return
    applyCell(idx, paintingRef.current.targetState)
  }

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!paintingRef.current.active) return
    const touch = e.touches[0]
    if (!touch) return
    const target = document.elementFromPoint(touch.clientX, touch.clientY)
    const idxAttr = target?.getAttribute('data-cell-idx')
    if (idxAttr !== null && idxAttr !== undefined) {
      const idx = Number(idxAttr)
      if (!Number.isNaN(idx)) applyCell(idx, paintingRef.current.targetState)
    }
  }

  const handleInvert = () => {
    setBoardState((prev) => {
      const current = prev.key === specKey ? prev.cells : baseSpec.cells
      const nextInv = prev.key === specKey ? !prev.inverted : true
      return { key: specKey, cells: current.map((v) => !v), inverted: nextInv }
    })
    setUserFlipped((n) => n + 1)
  }

  const handleWave = () => {
    waveTimersRef.current.forEach((id) => window.clearTimeout(id))
    waveTimersRef.current = []
    const { cols, rows } = baseSpec
    for (let col = 0; col < cols; col++) {
      const t1 = window.setTimeout(() => {
        setBoardState((prev) => {
          const current = prev.key === specKey ? prev.cells : baseSpec.cells
          const copy = current.slice()
          for (let r = 0; r < rows; r++) {
            const idx = r * cols + col
            copy[idx] = !copy[idx]
          }
          return { key: specKey, cells: copy, inverted: prev.key === specKey ? prev.inverted : false }
        })
      }, col * 18)
      const t2 = window.setTimeout(() => {
        setBoardState((prev) => {
          const current = prev.key === specKey ? prev.cells : baseSpec.cells
          const copy = current.slice()
          for (let r = 0; r < rows; r++) {
            const idx = r * cols + col
            copy[idx] = baseSpec.cells[idx]
          }
          return { key: specKey, cells: copy, inverted: false }
        })
      }, col * 18 + 260)
      waveTimersRef.current.push(t1, t2)
    }
  }

  const handleReset = () => {
    waveTimersRef.current.forEach((id) => window.clearTimeout(id))
    waveTimersRef.current = []
    setBoardState({ key: specKey, cells: baseSpec.cells, inverted: false })
    setUserFlipped(0)
  }

  const activeCount = useMemo(() => cells.reduce((sum, v) => sum + (v ? 1 : 0), 0), [cells])

  return (
    <section
      id="top"
      className="on-cobalt relative flex min-h-[100svh] flex-col justify-between bg-cobalt text-white select-none"
      aria-label="WildBlue 交互开关矩阵首屏"
    >
      {/* Top navigation bar */}
      <header className="mx-auto flex w-full max-w-[1380px] items-center justify-between px-5 pt-5 pb-3 sm:px-8">
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 text-sm font-medium tracking-tight text-white no-underline"
        >
          <span
            className="inline-flex h-5 w-9 items-center rounded-full bg-white p-0.5 transition-transform duration-200 group-hover:scale-105"
            aria-hidden="true"
          >
            <span className="ml-auto h-4 w-4 rounded-full bg-cobalt transition-transform duration-200 group-hover:-translate-x-0.5" />
          </span>
          <span className="font-display text-base font-semibold tracking-tight">{PROFILE.handle}</span>
          <span className="hidden text-cobalt-tint sm:inline">· {PROFILE.name}</span>
        </a>

        <nav aria-label="主导航" className="flex items-center gap-4 text-sm text-cobalt-tint sm:gap-7">
          <a href="#wall" className="transition-colors hover:text-white">
            作品墙
          </a>
          <a href="#projects" className="transition-colors hover:text-white">
            精选项目
          </a>
          <a href="#experience" className="transition-colors hover:text-white">
            实习履历
          </a>
          <a href="#contact" className="transition-colors hover:text-white">
            联系
          </a>
        </nav>
      </header>

      {/* Interactive Switchboard Canvas */}
      <div className="mx-auto flex w-full max-w-[1380px] flex-1 flex-col justify-center px-4 py-4 sm:px-8">
        <div
          className="grid w-full touch-none gap-[5px] sm:gap-[7px] md:gap-[8px]"
          style={{
            gridTemplateColumns: `repeat(${baseSpec.cols}, minmax(0, 1fr))`,
          }}
          role="group"
          aria-label="可拖拽拨动的 WILDBLUE 开关点阵，按住并拖动可连续切换开关"
          onTouchMove={handleTouchMove}
        >
          {cells.map((isOn, idx) => (
            <button
              key={idx}
              type="button"
              data-cell-idx={idx}
              aria-pressed={isOn}
              aria-label={`开关 ${idx + 1}，当前${isOn ? '开启' : '关闭'}`}
              onPointerDown={(e) => handlePointerDown(idx, e)}
              onPointerEnter={() => handlePointerEnter(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  applyCell(idx, !isOn)
                }
              }}
              className={[
                'relative aspect-[1.68/1] w-full rounded-full p-[2px] transition-colors duration-150 focus-visible:outline-white',
                isOn
                  ? 'bg-white shadow-[0_2px_6px_rgba(8,18,90,0.28)]'
                  : 'bg-cobalt-deep/85 shadow-[inset_0_1px_2px_rgba(7,15,78,0.45)] hover:bg-[#1e43ff]',
              ].join(' ')}
            >
              <span
                className={[
                  'block h-full aspect-square rounded-full transition-transform duration-150 ease-out',
                  isOn
                    ? 'translate-x-[72%] bg-cobalt'
                    : 'translate-x-0 bg-[#3B5BFF]/70',
                ].join(' ')}
              />
            </button>
          ))}
        </div>

        {/* Interactive control strip */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-cobalt-tint sm:mt-6">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setPreset(preset === 'wildblue' ? 'aistack' : 'wildblue')}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 font-mono text-white transition-colors hover:bg-white/20"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              切换字形：{preset === 'wildblue' ? 'WILDBLUE' : 'AI STACK'}
            </button>
            <button
              type="button"
              onClick={handleWave}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-white transition-colors hover:bg-white/20"
            >
              <Waves className="h-3.5 w-3.5" aria-hidden="true" />
              波浪扫描
            </button>
            <button
              type="button"
              onClick={handleInvert}
              className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-white transition-colors hover:bg-white/20"
            >
              {inverted ? '恢复正相' : '面板反相'}
            </button>
            {userFlipped > 0 && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-transparent px-3 py-1.5 text-cobalt-tint transition-colors hover:border-white/50 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                复原面板
              </button>
            )}
          </div>

          <p className="font-mono tabular-nums text-cobalt-tint">
            按住拖动拨动开关 · 已点亮 {activeCount}/{cells.length}
            {userFlipped > 0 ? ` · 你已拨动 ${userFlipped} 次` : ''}
          </p>
        </div>
      </div>

      {/* Bottom statement row (Switchboard Folio bottom hierarchy) */}
      <div className="mx-auto grid w-full max-w-[1380px] grid-cols-1 items-end gap-6 border-t border-white/15 px-5 pt-6 pb-8 sm:px-8 lg:grid-cols-12 lg:py-8">
        <div className="lg:col-span-7">
          <h1 className="font-display text-[26px] leading-[1.14] font-semibold tracking-[-0.03em] text-balance text-white sm:text-5xl sm:leading-[1.08]">
            AI 全栈与前端交互工程师。
            <br />
            每个状态，都经得起实机验收。
          </h1>
        </div>

        <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end lg:text-right">
          <p className="max-w-[44ch] text-sm leading-relaxed text-cobalt-tint sm:text-[15px]">
            王博扬（WildBlue）· 腾讯光子、节升 MES、KongPaper 三段全栈实习经历；专注可恢复 Agent 工作流、低延迟前端架构与真机可玩作品。
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-cobalt no-underline transition-transform duration-200 hover:-translate-y-0.5 hover:bg-cobalt-tint"
            >
              浏览全部作品
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/30 px-4 py-2.5 text-sm font-medium text-white no-underline transition-colors hover:border-white hover:bg-white/10"
            >
              GitHub 主页
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
