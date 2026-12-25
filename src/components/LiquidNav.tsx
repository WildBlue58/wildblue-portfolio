import { useEffect, useRef, useState, type RefObject } from 'react'
import { createLiquidTabs, type LiquidTabs } from 'liquid-glass-surfaces/glass'
import 'liquid-glass-surfaces/glass.css'

interface LiquidNavProps {
  labels: readonly string[]
  selected: number
  onSelect: (index: number) => void
  sceneRef: RefObject<HTMLElement | null>
  renderScene: (width: number, height: number) => CanvasImageSource
  height: number
  tabWidth: number
  ariaLabel: string
  className?: string
}

function supportsWebGL2() {
  if (typeof document === 'undefined') return false
  try {
    const probe = document.createElement('canvas')
    return Boolean(probe.getContext('webgl2'))
  } catch {
    return false
  }
}

export function LiquidNav({
  labels,
  selected,
  onSelect,
  sceneRef,
  renderScene,
  height,
  tabWidth,
  ariaLabel,
  className,
}: LiquidNavProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const tabsRef = useRef<LiquidTabs | null>(null)
  const onSelectRef = useRef(onSelect)
  const renderSceneRef = useRef(renderScene)
  const labelsRef = useRef(labels)
  const selectedRef = useRef(selected)
  const [fallback, setFallback] = useState(() => !supportsWebGL2())

  useEffect(() => {
    onSelectRef.current = onSelect
    renderSceneRef.current = renderScene
    labelsRef.current = labels
    selectedRef.current = selected
  }, [labels, onSelect, renderScene, selected])

  const labelsKey = labels.join('\u0001')

  useEffect(() => {
    if (fallback) return
    const host = hostRef.current
    const scene = sceneRef.current
    if (!host || !scene) return

    host.replaceChildren()
    let tabs: LiquidTabs | null = null
    let cancelled = false

    try {
      tabs = createLiquidTabs({
        host,
        labels: labelsRef.current,
        selected: selectedRef.current,
        theme: 'dark',
        height,
        tabWidth,
        resolution: 1.5,
        frost: 0.62,
        accentColor: '#F3F2ED',
        contourOpacity: 0.16,
        autoSelectSpeed: 1.1,
        label: ariaLabel,
        onSelect: (index) => onSelectRef.current(index),
        backdrop: {
          element: scene,
          render: (width, renderHeight) => renderSceneRef.current(width, renderHeight),
        },
      })
      tabsRef.current = tabs
    } catch (error) {
      console.error('Liquid glass tabs unavailable, falling back to CSS chrome.', error)
      queueMicrotask(() => setFallback(true))
      host.replaceChildren()
      return
    }

    void document.fonts?.ready.then(() => {
      if (!cancelled) tabsRef.current?.refresh()
    })

    return () => {
      cancelled = true
      tabs?.destroy()
      tabsRef.current = null
      host.replaceChildren()
    }
  }, [fallback, labelsKey, height, tabWidth, sceneRef, ariaLabel])

  useEffect(() => {
    tabsRef.current?.select(selected, { animate: true })
  }, [selected])

  if (fallback) {
    return (
      <nav aria-label={ariaLabel} className={className}>
        <div className="glass-surface flex items-center gap-1 rounded-full p-1">
          {labels.map((label, index) => {
            const isSelected = index === selected
            return (
              <button
                key={label}
                type="button"
                aria-current={isSelected ? 'page' : undefined}
                onClick={() => onSelect(index)}
                className={[
                  'rounded-full px-4 py-2 text-xs font-medium transition-colors',
                  isSelected
                    ? 'bg-porcelain text-night'
                    : 'text-salt/75 hover:bg-white/10 hover:text-porcelain',
                ].join(' ')}
              >
                {label}
              </button>
            )
          })}
        </div>
      </nav>
    )
  }

  return (
    <div className={className}>
      <div
        ref={hostRef}
        className="liquid-host"
        style={{ minWidth: labels.length * tabWidth, minHeight: height }}
      />
    </div>
  )
}
