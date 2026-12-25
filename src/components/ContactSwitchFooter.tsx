import { useEffect, useState } from 'react'
import { ArrowUp, BookOpen, Check, Copy, Mail } from 'lucide-react'
import { GitHubMark } from './GitHubMark'
import { PROFILE } from '../data/portfolio'

export function ContactSwitchFooter() {
  const [copied, setCopied] = useState(false)
  const [showDock, setShowDock] = useState(false)
  const [switches, setSwitches] = useState<Record<string, boolean>>({
    github: true,
    juejin: true,
    email: false,
  })

  useEffect(() => {
    const updateDock = () => {
      setShowDock(window.scrollY > window.innerHeight * 0.55)
    }
    updateDock()
    window.addEventListener('scroll', updateDock, { passive: true })
    window.addEventListener('resize', updateDock, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateDock)
      window.removeEventListener('resize', updateDock)
    }
  }, [])

  const toggleSwitch = (key: string) => {
    setSwitches((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setSwitches((prev) => ({ ...prev, email: true }))
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  return (
    <>
      <footer
        id="contact"
        className="on-cobalt bg-cobalt pb-28 text-white sm:pb-32"
        aria-label="联系方式与互动开关条"
      >
        <div className="mx-auto max-w-[1640px] px-5 pt-20 sm:px-8 lg:px-12 sm:pt-28">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl leading-[1.12] font-semibold tracking-[-0.03em] text-balance text-white sm:text-5xl">
                正在寻找能把 AI 能力做成真产品的全栈实习生？
              </h2>
              <p className="mt-4 max-w-[54ch] text-[15px] leading-relaxed text-cobalt-tint">
                {PROFILE.location}。欢迎就 AI 应用全栈、Agent 工作流画布或前端架构实习机会直接联系，24 小时内回复。
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              <button
                type="button"
                onClick={() => void copyEmail()}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-cobalt transition-transform duration-200 hover:-translate-y-0.5 hover:bg-cobalt-tint"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    已复制 {PROFILE.email}
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    复制邮箱：{PROFILE.email}
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Switchboard Contact Row */}
          <div className="mt-14 divide-y divide-white/15 border-y border-white/15">
            <div className="flex flex-wrap items-center justify-between gap-4 py-5">
              <div className="flex items-center gap-3">
                <GitHubMark className="h-5 w-5 text-cobalt-tint" />
                <div>
                  <p className="font-display text-lg font-medium text-white">GitHub 开源仓库</p>
                  <p className="font-mono text-xs text-cobalt-tint">github.com/WildBlue58</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-white underline hover:text-cobalt-tint"
                >
                  打开主页
                </a>
                <button
                  type="button"
                  role="switch"
                  aria-checked={switches.github}
                  aria-label="切换 GitHub 通道开关"
                  onClick={() => toggleSwitch('github')}
                  className={[
                    'inline-flex h-7 w-13 items-center rounded-full p-1 transition-colors',
                    switches.github ? 'bg-white' : 'bg-cobalt-deep',
                  ].join(' ')}
                >
                  <span
                    className={[
                      'h-5 w-5 rounded-full transition-transform duration-200',
                      switches.github
                        ? 'translate-x-6 bg-cobalt'
                        : 'translate-x-0 bg-cobalt-tint/60',
                    ].join(' ')}
                  />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 py-5">
              <div className="flex items-center gap-3">
                <BookOpen className="h-5 w-5 text-cobalt-tint" aria-hidden="true" />
                <div>
                  <p className="font-display text-lg font-medium text-white">掘金技术专栏（90+ 篇原创）</p>
                  <p className="font-mono text-xs text-cobalt-tint">juejin.cn/user/957053856400634</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <a
                  href={PROFILE.juejinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-white underline hover:text-cobalt-tint"
                >
                  阅读文章
                </a>
                <button
                  type="button"
                  role="switch"
                  aria-checked={switches.juejin}
                  aria-label="切换掘金通道开关"
                  onClick={() => toggleSwitch('juejin')}
                  className={[
                    'inline-flex h-7 w-13 items-center rounded-full p-1 transition-colors',
                    switches.juejin ? 'bg-white' : 'bg-cobalt-deep',
                  ].join(' ')}
                >
                  <span
                    className={[
                      'h-5 w-5 rounded-full transition-transform duration-200',
                      switches.juejin
                        ? 'translate-x-6 bg-cobalt'
                        : 'translate-x-0 bg-cobalt-tint/60',
                    ].join(' ')}
                  />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 py-5">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-cobalt-tint" aria-hidden="true" />
                <div>
                  <p className="font-display text-lg font-medium text-white">直达邮件沟通</p>
                  <p className="font-mono text-xs text-cobalt-tint">{PROFILE.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-sm font-medium text-white underline hover:text-cobalt-tint"
                >
                  发送邮件
                </a>
                <button
                  type="button"
                  role="switch"
                  aria-checked={switches.email}
                  aria-label="切换邮件通道开关"
                  onClick={() => void copyEmail()}
                  className={[
                    'inline-flex h-7 w-13 items-center rounded-full p-1 transition-colors',
                    switches.email ? 'bg-white' : 'bg-cobalt-deep',
                  ].join(' ')}
                >
                  <span
                    className={[
                      'h-5 w-5 rounded-full transition-transform duration-200',
                      switches.email
                        ? 'translate-x-6 bg-cobalt'
                        : 'translate-x-0 bg-cobalt-tint/60',
                    ].join(' ')}
                  />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-cobalt-tint">
            <p>© 2026 WildBlue（王博扬）· React 19 + Tailwind CSS 4 + Motion + Lenis</p>
            <p className="font-mono">Switchboard × 3D Scroll Walls</p>
          </div>
        </div>
      </footer>

      {/* macOS-style floating quick dock — appears after scrolling past the hero */}
      <nav
        aria-label="快捷浮动导航栏"
        aria-hidden={!showDock}
        className={[
          'fixed bottom-4 left-1/2 z-40 flex max-w-[calc(100vw-24px)] -translate-x-1/2 items-center gap-1 rounded-full bg-surface/94 px-2 py-1.5 shadow-[0_12px_32px_rgba(13,17,23,0.14)] backdrop-blur-md transition-all duration-300',
          showDock
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-6 opacity-0',
        ].join(' ')}
      >
        <a
          href="#top"
          tabIndex={showDock ? 0 : -1}
          aria-label="回到顶部开关面板"
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium whitespace-nowrap text-ink-2 no-underline transition-transform duration-150 hover:-translate-y-0.5 hover:bg-canvas hover:text-cobalt sm:px-3"
        >
          <ArrowUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">开关</span>
        </a>
        <a
          href="#projects"
          tabIndex={showDock ? 0 : -1}
          className="inline-flex h-9 shrink-0 items-center rounded-full px-2.5 text-xs font-medium whitespace-nowrap text-ink-2 no-underline transition-transform duration-150 hover:-translate-y-0.5 hover:bg-canvas hover:text-cobalt sm:px-3"
        >
          作品
        </a>
        <a
          href="#experience"
          tabIndex={showDock ? 0 : -1}
          className="inline-flex h-9 shrink-0 items-center rounded-full px-2.5 text-xs font-medium whitespace-nowrap text-ink-2 no-underline transition-transform duration-150 hover:-translate-y-0.5 hover:bg-canvas hover:text-cobalt sm:px-3"
        >
          履历
        </a>
        <span className="mx-0.5 h-4 w-px shrink-0 bg-line" aria-hidden="true" />
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noreferrer"
          tabIndex={showDock ? 0 : -1}
          aria-label="访问 WildBlue GitHub"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-ink-2 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-canvas hover:text-cobalt"
        >
          <GitHubMark className="h-4 w-4" />
        </a>
        <a
          href={PROFILE.juejinUrl}
          target="_blank"
          rel="noreferrer"
          tabIndex={showDock ? 0 : -1}
          aria-label="访问 WildBlue 掘金专栏"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-ink-2 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-canvas hover:text-cobalt"
        >
          <BookOpen className="h-4 w-4" aria-hidden="true" />
        </a>
        <button
          type="button"
          tabIndex={showDock ? 0 : -1}
          onClick={() => void copyEmail()}
          aria-label="复制联系邮箱"
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-cobalt px-3.5 text-xs font-medium whitespace-nowrap text-white transition-transform duration-150 hover:-translate-y-0.5 hover:bg-cobalt-deep"
        >
          {copied ? <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> : <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
          <span>{copied ? '已复制' : '联系'}</span>
        </button>
      </nav>
    </>
  )
}
