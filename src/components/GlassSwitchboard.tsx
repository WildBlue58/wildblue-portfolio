import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { RotateCcw, Sparkles, Waves } from 'lucide-react'
import { buildWordGrid } from '../data/switchboardFont'

type PresetKey = 'wildblue' | 'aistack'
type GridSize = 'desktop' | 'tablet' | 'mobile'

function useResponsiveGrid() {
  const [size, setSize] = useState<GridSize>(() => {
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

const GRID: Record<GridSize, { cols: number; rows: number; gapClass: string }> = {
  desktop: { cols: 57, rows: 9, gapClass: 'gap-[5px]' },
  tablet: { cols: 51, rows: 9, gapClass: 'gap-[4px]' },
  mobile: { cols: 45, rows: 9, gapClass: 'gap-[2px]' },
}

function makeSpec(preset: PresetKey, size: GridSize) {
  const { cols, rows } = GRID[size]
  return buildWordGrid(preset === 'aistack' ? 'AI STACK' : 'WILDBLUE', cols, rows)
}

export function GlassSwitchboard() {
  const size = useResponsiveGrid()
  const [preset, setPreset] = useState<PresetKey>('wildblue')
  const baseSpec = useMemo(() => makeSpec(preset, size), [preset, size])
  const specKey = `${preset}:${size}`

  const [boardState, setBoardState] = useState<{
    key: string
    cells: boolean[]
    inverted: boolean
  }>(() => ({ key: specKey, cells: baseSpec.cells, inverted: false }))
  const [userFlipped, setUserFlipped] = useState(0)
  const [focusIndex, setFocusIndex] = useState(0)
  const gridRef = useRef<HTMLDivElement>(null)

  const cells = boardState.key === specKey ? boardState.cells : baseSpec.cells
  const inverted = boardState.key === specKey ? boardState.inverted : false
  const focusPosition = Math.min(focusIndex, cells.length - 1)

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
        return {
          key: specKey,
          cells: copy,
          inverted: prev.key === specKey ? prev.inverted : false,
        }
      })
      setUserFlipped((n) => n + 1)
    },
    [baseSpec.cells, specKey],
  )

  const handlePointerDown = (idx: number, event: React.PointerEvent) => {
    event.preventDefault()
    const nextValue = !cells[idx]
    paintingRef.current = { active: true, targetState: nextValue }
    applyCell(idx, nextValue)
  }

  const handlePointerEnter = (idx: number) => {
    if (!paintingRef.current.active) return
    applyCell(idx, paintingRef.current.targetState)
  }

  const handleTouchMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!paintingRef.current.active || event.pointerType !== 'touch') return
    const target = document.elementFromPoint(event.clientX, event.clientY)
    const idxAttr = target?.getAttribute('data-cell-idx')
    if (idxAttr !== null && idxAttr !== undefined) {
      const idx = Number(idxAttr)
      if (!Number.isNaN(idx)) applyCell(idx, paintingRef.current.targetState)
    }
  }

  const handleCellKeyDown = (idx: number, event: React.KeyboardEvent<HTMLButtonElement>) => {
    const { cols: gridCols, rows: gridRows } = GRID[size]
    const row = Math.floor(idx / gridCols)
    const col = idx % gridCols
    let next = idx

    if (event.key === 'ArrowRight') next = row * gridCols + ((col + 1) % gridCols)
    else if (event.key === 'ArrowLeft') next = row * gridCols + ((col - 1 + gridCols) % gridCols)
    else if (event.key === 'ArrowDown') next = ((row + 1) % gridRows) * gridCols + col
    else if (event.key === 'ArrowUp') next = ((row - 1 + gridRows) % gridRows) * gridCols + col
    else if (event.key === 'Home') next = row * gridCols
    else if (event.key === 'End') next = row * gridCols + gridCols - 1
    else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      applyCell(idx, !cells[idx])
      return
    } else {
      return
    }

    event.preventDefault()
    setFocusIndex(next)
    gridRef.current?.querySelector<HTMLButtonElement>(`[data-cell-idx="${next}"]`)?.focus()
  }

  const handleInvert = () => {
    setBoardState((prev) => {
      const current = prev.key === specKey ? prev.cells : baseSpec.cells
      const nextInv = prev.key === specKey ? !prev.inverted : true
      return { key: specKey, cells: current.map((value) => !value), inverted: nextInv }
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
          for (let row = 0; row < rows; row++) {
            const idx = row * cols + col
            copy[idx] = !copy[idx]
          }
          return {
            key: specKey,
            cells: copy,
            inverted: prev.key === specKey ? prev.inverted : false,
          }
        })
      }, col * 15)
      const t2 = window.setTimeout(() => {
        setBoardState((prev) => {
          const current = prev.key === specKey ? prev.cells : baseSpec.cells
          const copy = current.slice()
          for (let row = 0; row < rows; row++) {
            const idx = row * cols + col
            copy[idx] = baseSpec.cells[idx]
          }
          return { key: specKey, cells: copy, inverted: false }
        })
      }, col * 15 + 260)
      waveTimersRef.current.push(t1, t2)
    }
  }

  const handleReset = () => {
    waveTimersRef.current.forEach((id) => window.clearTimeout(id))
    waveTimersRef.current = []
    setBoardState({ key: specKey, cells: baseSpec.cells, inverted: false })
    setUserFlipped(0)
  }

  const activeCount = useMemo(
    () => cells.reduce((sum, value) => sum + (value ? 1 : 0), 0),
    [cells],
  )

  const { cols, gapClass } = GRID[size]

  return (
    <div className="relative">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <p className="text-[11px] text-mist/65 sm:text-xs">
          <span className="font-medium text-salt/85">互动音浪点阵</span>
          <span className="mx-2 text-white/20">/</span>
          按住拖动点亮，或直接拨动开关
          <span className="ml-2 font-mono tabular-nums text-mist/65">
            {activeCount}/{cells.length}
            {userFlipped > 0 ? ` · 已拨动 ${userFlipped} 次` : ''}
          </span>
        </p>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPreset(preset === 'wildblue' ? 'aistack' : 'wildblue')}
            className="glass-chip inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] text-salt/85 transition-colors hover:bg-white/10 hover:text-porcelain"
          >
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            字形：{preset === 'wildblue' ? 'WILDBLUE' : 'AI STACK'}
          </button>
          <button
            type="button"
            onClick={handleWave}
            className="glass-chip inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] text-salt/85 transition-colors hover:bg-white/10 hover:text-porcelain"
          >
            <Waves className="h-3 w-3" aria-hidden="true" />
            波浪扫描
          </button>
          <button
            type="button"
            onClick={handleInvert}
            className="glass-chip rounded-full px-3 py-1.5 text-[11px] text-salt/85 transition-colors hover:bg-white/10 hover:text-porcelain"
          >
            {inverted ? '恢复正相' : '面板反相'}
          </button>
          {userFlipped > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] text-mist/65 transition-colors hover:text-porcelain"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              复原
            </button>
          )}
        </div>
      </div>

      <p id="switchboard-hint" className="sr-only">
        使用方向键在点阵间移动，按空格或回车切换开关；也可以按住鼠标或手指拖动连续拨动。
      </p>
      <div
        ref={gridRef}
        className={`mt-3 grid w-full touch-none ${gapClass}`}
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
        role="group"
        aria-label="可拖拽拨动的 WILDBLUE 液态玻璃开关点阵"
        aria-describedby="switchboard-hint"
        onPointerMove={handleTouchMove}
      >
        {cells.map((isOn, idx) => (
          <button
            key={idx}
            type="button"
            data-cell-idx={idx}
            tabIndex={idx === focusPosition ? 0 : -1}
            aria-pressed={isOn}
            aria-label={`开关 ${idx + 1}，当前${isOn ? '开启' : '关闭'}`}
            onFocus={() => setFocusIndex(idx)}
            onKeyDown={(event) => handleCellKeyDown(idx, event)}
            onPointerDown={(event) => handlePointerDown(idx, event)}
            onPointerEnter={() => handlePointerEnter(idx)}
            className={[
              'relative aspect-[1.68/1] w-full cursor-pointer rounded-full p-[1.5px] transition-[background-color,box-shadow] duration-200',
              isOn
                ? 'bg-porcelain shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_7px_rgba(0,0,0,0.38)]'
                : 'bg-white/[0.075] shadow-[inset_0_1px_1px_rgba(255,255,255,0.16),inset_0_-1px_2px_rgba(0,0,0,0.5)] hover:bg-white/[0.14]',
            ].join(' ')}
          >
            <span
              className={[
                'block aspect-square h-full rounded-full transition-transform duration-200 ease-out',
                isOn
                  ? 'translate-x-[68%] bg-sea shadow-[0_1px_2px_rgba(0,0,0,0.3)]'
                  : 'translate-x-0 bg-mist/35',
              ].join(' ')}
            />
          </button>
        ))}
      </div>
    </div>
  )
}
