import { useRef, useState, type PointerEvent } from 'react'
import { Disc3, Pause, Play } from 'lucide-react'

interface VinylPlayerProps {
  track: {
    side: string
    song: string
  }
}

export function VinylPlayer({ track }: VinylPlayerProps) {
  const [spinning, setSpinning] = useState(true)
  const stageRef = useRef<HTMLDivElement>(null)

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current
    if (!stage || event.pointerType === 'touch') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = stage.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    stage.style.setProperty('--vinyl-ry', `${(x * 9).toFixed(2)}deg`)
    stage.style.setProperty('--vinyl-rx', `${(-y * 7).toFixed(2)}deg`)
  }

  const resetTilt = () => {
    const stage = stageRef.current
    if (!stage) return
    stage.style.setProperty('--vinyl-ry', '0deg')
    stage.style.setProperty('--vinyl-rx', '0deg')
  }

  return (
    <div
      ref={stageRef}
      data-spinning={spinning}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      className="vinyl-stage relative mx-auto aspect-square w-full max-w-[250px] select-none sm:max-w-[340px] lg:max-w-[420px]"
      aria-label={`玻璃唱片机，正在展示《${track.song}》`}
    >
      <div className="vinyl-tilt absolute inset-0">
        {/* Glass sleeve behind the disc */}
        <div
          aria-hidden="true"
          className="vinyl-sleeve absolute inset-[8%] -rotate-[7deg] rounded-[2.4rem]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-[8%] -rotate-[7deg] rounded-[2.4rem] border border-white/10"
        />

        {/* Rotating record */}
        <div className="absolute inset-[5%] grid place-items-center">
          <div
            className="vinyl-disc aspect-square w-[86%]"
            data-spinning={spinning}
            aria-hidden="true"
          >
            <div className="vinyl-label absolute top-1/2 left-1/2 aspect-square w-[34%] -translate-x-1/2 -translate-y-1/2 rounded-full">
              <div className="flex h-full flex-col items-center justify-center gap-0.5 text-[#26120c]">
                <span className="font-mono text-[6px] font-semibold tracking-[0.24em] sm:text-[8px]">
                  SIDE A
                </span>
                <span className="font-serif text-[16px] leading-none italic sm:text-[24px] lg:text-[30px]">
                  WildBlue
                </span>
                <span className="font-mono text-[6px] tracking-[0.18em] opacity-70 sm:text-[8px]">
                  2026 · 33⅓
                </span>
                <span
                  className="mt-1.5 block h-2 w-2 rounded-full bg-night shadow-[inset_0_1px_2px_rgba(0,0,0,0.6)]"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Stylised tonearm */}
        <svg
          className="vinyl-tonearm absolute top-[1%] right-[1%] h-[48%] w-auto"
          viewBox="0 0 120 240"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="96"
            cy="26"
            r="17"
            fill="rgba(228,239,235,0.14)"
            stroke="rgba(228,239,235,0.5)"
            strokeWidth="2"
          />
          <circle cx="96" cy="26" r="4" fill="#E4EFEB" />
          <path
            d="M96 43 L69 138 L57 196"
            stroke="url(#tonearm-steel)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="38"
            y="190"
            width="38"
            height="19"
            rx="9"
            transform="rotate(-19 57 200)"
            fill="#E4EFEB"
            fillOpacity="0.88"
            stroke="#25414A"
            strokeWidth="2"
          />
          <defs>
            <linearGradient id="tonearm-steel" x1="96" y1="43" x2="57" y2="196">
              <stop stopColor="#E4EFEB" stopOpacity="0.86" />
              <stop offset="0.55" stopColor="#9BBDBD" stopOpacity="0.72" />
              <stop offset="1" stopColor="#557B79" stopOpacity="0.9" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Floating control chips — functional liquid glass chrome */}
      <div className="glass-chip absolute bottom-[1%] left-1/2 flex max-w-[92%] -translate-x-1/2 items-center gap-2 rounded-full px-3.5 py-2 whitespace-nowrap sm:left-[-4%] sm:translate-x-0">
        <Disc3 className="h-3.5 w-3.5 shrink-0 text-ember-soft" aria-hidden="true" />
        <span className="hidden font-mono text-[10px] tracking-[0.16em] text-mist/65 sm:inline">
          NOW SPINNING
        </span>
        <span className="font-serif text-base leading-none text-porcelain italic sm:text-lg">
          《{track.song}》
        </span>
      </div>

      <button
        type="button"
        onClick={() => setSpinning((value) => !value)}
        aria-label={spinning ? '暂停唱片旋转' : '继续旋转唱片'}
        className="glass-chip absolute top-[3%] left-[3%] inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[11px] font-medium text-porcelain transition-colors hover:bg-white/10 sm:left-[1%]"
      >
        {spinning ? (
          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        {spinning ? '暂停唱片' : '继续旋转'}
      </button>
    </div>
  )
}
