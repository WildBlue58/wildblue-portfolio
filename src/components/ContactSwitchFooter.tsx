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

  const renderSwitch = (label: string, onClick: () => void, checked: boolean) => (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onClick}
      className={[
        'inline-flex h-7 w-13 shrink-0 cursor-pointer items-center rounded-full p-1 transition-[background-color,box-shadow] duration-200',
        checked
          ? 'bg-porcelain shadow-[inset_0_1px_2px_rgba(0,0,0,0.28)]'
          : 'bg-white/[0.09] shadow-[inset_0_0_0_1px_rgba(228,239,235,0.16)]',
      ].join(' ')}
    >
      <span
        className={[
          'h-5 w-5 rounded-full transition-transform duration-200',
          checked ? 'translate-x-6 bg-sea' : 'translate-x-0 bg-mist/45',
        ].join(' ')}
      />
    </button>
  )

  return (
    <>
      <footer
        id="contact"
        className="relative overflow-hidden bg-[linear-gradient(180deg,#06161c_0%,#0b252d_60%,#0a2028_100%)] pt-24 pb-32 text-porcelain sm:pt-32"
        aria-label="联系方式与互动开关条"
      >
        <div
          aria-hidden="true"
          className="wall-rings pointer-events-none absolute -right-56 -bottom-56 h-[820px] w-[820px] opacity-50"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-[-6%] h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(199,228,229,0.16),transparent_68%)]"
        />

        <div className="relative mx-auto max-w-[1640px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p
                aria-hidden="true"
                className="font-serif text-4xl leading-none text-mist/80 italic sm:text-6xl"
              >
                哎哟，不错哦。
              </p>
              <h2 className="mt-6 max-w-[20ch] font-display text-3xl leading-[1.12] font-semibold tracking-[-0.03em] text-balance text-porcelain sm:text-5xl">
                正在寻找能把 AI 能力做成真产品的全栈实习生？
              </h2>
              <p className="mt-4 max-w-[54ch] text-[15px] leading-relaxed text-salt/70">
                {PROFILE.location}。欢迎就 AI 应用全栈、Agent 工作流画布或前端架构实习机会直接联系，24
                小时内回复。
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              <button
                type="button"
                onClick={() => void copyEmail()}
                className="sheen inline-flex items-center gap-2 rounded-full bg-porcelain px-5 py-3 text-sm font-semibold text-night transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white"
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

          <div className="mt-14 divide-y divide-white/10 border-y border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-4 py-5">
              <div className="flex items-center gap-3">
                <GitHubMark className="h-5 w-5 text-mist/60" />
                <div>
                  <p className="font-display text-lg font-medium text-porcelain">GitHub 开源仓库</p>
                  <p className="font-mono text-xs text-salt/65">github.com/WildBlue58</p>
                </div>
              </div>
              <div className="ml-auto flex items-center gap-4">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-porcelain underline hover:text-mist"
                >
                  打开主页
                </a>
                {renderSwitch('切换 GitHub 通道开关', () => toggleSwitch('github'), switches.github)}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 py-5">
              <div className="flex items-center gap-3">
                <BookOpen className="h-5 w-5 text-mist/60" aria-hidden="true" />
                <div>
                  <p className="font-display text-lg font-medium text-porcelain">
                    掘金技术专栏（90+ 篇原创）
                  </p>
                  <p className="font-mono text-xs text-salt/65">juejin.cn/user/957053856400634</p>
                </div>
              </div>
              <div className="ml-auto flex items-center gap-4">
                <a
                  href={PROFILE.juejinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-porcelain underline hover:text-mist"
                >
                  阅读文章
                </a>
                {renderSwitch('切换掘金通道开关', () => toggleSwitch('juejin'), switches.juejin)}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 py-5">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-mist/60" aria-hidden="true" />
                <div>
                  <p className="font-display text-lg font-medium text-porcelain">直达邮件沟通</p>
                  <p className="font-mono text-xs text-salt/65">{PROFILE.email}</p>
                </div>
              </div>
              <div className="ml-auto flex items-center gap-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-sm font-medium text-porcelain underline hover:text-mist"
                >
                  发送邮件
                </a>
                {renderSwitch('切换邮件通道开关', () => void copyEmail(), switches.email)}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 text-xs text-salt/65">
            <p>© 2026 WildBlue · React 19 + Tailwind CSS 4 + Motion + Lenis</p>
            <p className="font-serif text-sm text-mist/65 italic">Night Voyage Glass Room</p>
          </div>
        </div>
      </footer>

      <nav
        aria-label="快捷浮动导航栏"
        aria-hidden={!showDock}
        className={[
          'floating-dock fixed bottom-4 left-1/2 z-40 flex max-w-[calc(100vw-24px)] -translate-x-1/2 items-center gap-1 rounded-full px-2 py-1.5 transition-all duration-300',
          showDock
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-6 opacity-0',
        ].join(' ')}
      >
        <a
          href="#top"
          tabIndex={showDock ? 0 : -1}
          aria-label="回到顶部唱片机首屏"
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium whitespace-nowrap text-mist/75 no-underline transition-[transform,background-color,color] duration-150 hover:-translate-y-0.5 hover:bg-white/10 hover:text-porcelain sm:px-3"
        >
          <ArrowUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">顶部</span>
        </a>
        <a
          href="#projects"
          tabIndex={showDock ? 0 : -1}
          className="inline-flex h-9 shrink-0 items-center rounded-full px-2.5 text-xs font-medium whitespace-nowrap text-mist/75 no-underline transition-[transform,background-color,color] duration-150 hover:-translate-y-0.5 hover:bg-white/10 hover:text-porcelain sm:px-3"
        >
          作品
        </a>
        <a
          href="#experience"
          tabIndex={showDock ? 0 : -1}
          className="inline-flex h-9 shrink-0 items-center rounded-full px-2.5 text-xs font-medium whitespace-nowrap text-mist/75 no-underline transition-[transform,background-color,color] duration-150 hover:-translate-y-0.5 hover:bg-white/10 hover:text-porcelain sm:px-3"
        >
          履历
        </a>
        <span className="mx-0.5 h-4 w-px shrink-0 bg-white/15" aria-hidden="true" />
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noreferrer"
          tabIndex={showDock ? 0 : -1}
          aria-label="访问 WildBlue GitHub"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-mist/75 transition-[transform,background-color,color] duration-150 hover:-translate-y-0.5 hover:bg-white/10 hover:text-porcelain"
        >
          <GitHubMark className="h-4 w-4" />
        </a>
        <a
          href={PROFILE.juejinUrl}
          target="_blank"
          rel="noreferrer"
          tabIndex={showDock ? 0 : -1}
          aria-label="访问 WildBlue 掘金专栏"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-mist/75 transition-[transform,background-color,color] duration-150 hover:-translate-y-0.5 hover:bg-white/10 hover:text-porcelain"
        >
          <BookOpen className="h-4 w-4" aria-hidden="true" />
        </a>
        <button
          type="button"
          tabIndex={showDock ? 0 : -1}
          onClick={() => void copyEmail()}
          aria-label="复制联系邮箱"
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-porcelain px-3.5 text-xs font-semibold whitespace-nowrap text-night transition-[transform,background-color] duration-150 hover:-translate-y-0.5 hover:bg-white"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          ) : (
            <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          )}
          <span>{copied ? '已复制' : '联系'}</span>
        </button>
      </nav>
    </>
  )
}
