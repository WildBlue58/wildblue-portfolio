import { useCallback, useEffect, useRef, useState } from 'react'
import { ExternalLink, MonitorPlay, Star, X } from 'lucide-react'
import { GitHubMark } from './GitHubMark'
import type { ProjectItem } from '../data/portfolio'

interface ProjectDialogProps {
  project: ProjectItem | null
  onClose: () => void
}

let cachedDisplayTransition: boolean | undefined

function canTransitionDisplay(): boolean {
  if (cachedDisplayTransition !== undefined) return cachedDisplayTransition
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false
  }
  const probe = document.createElement('div')
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;'
  document.body.appendChild(probe)
  void getComputedStyle(probe).display
  probe.style.display = 'none'
  cachedDisplayTransition = getComputedStyle(probe).display === 'block'
  probe.remove()
  return cachedDisplayTransition
}

function supportsTopLayerExit(): boolean {
  return Boolean(window.CSS?.supports?.('overlay', 'auto')) && canTransitionDisplay()
}

function ProjectPreview({ project }: { project: ProjectItem }) {
  const [previewMode, setPreviewMode] = useState<'shot' | 'live'>('shot')

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="预览方式"
          className="inline-flex items-center gap-1 rounded-full bg-surface p-1 shadow-[inset_0_0_0_1px_rgba(32,41,41,0.08)]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={previewMode === 'shot'}
            onClick={() => setPreviewMode('shot')}
            className={[
              'rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors',
              previewMode === 'shot' ? 'bg-night text-porcelain' : 'text-ink-2 hover:text-ink',
            ].join(' ')}
          >
            实机截图
          </button>
          {project.liveUrl && (
            <button
              type="button"
              role="tab"
              aria-selected={previewMode === 'live'}
              onClick={() => setPreviewMode('live')}
              className={[
                'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors',
                previewMode === 'live' ? 'bg-night text-porcelain' : 'text-ink-2 hover:text-ink',
              ].join(' ')}
            >
              <MonitorPlay className="h-3.5 w-3.5" aria-hidden="true" />
              在线实时预览
            </button>
          )}
        </div>
        <span className="text-xs text-ink-muted">
          {previewMode === 'live' && project.liveUrl
            ? '直接内嵌加载线上站点，可交互操作'
            : '来自最新生产构建的真实运行画面'}
        </span>
      </div>

      <div className="mt-3 overflow-hidden rounded-[1.15rem] bg-[#e6ebe8] shadow-[0_18px_36px_-24px_rgba(32,41,41,0.5)]">
        {previewMode === 'live' && project.liveUrl ? (
          <iframe
            key={project.liveUrl}
            src={project.liveUrl}
            title={`${project.name} 在线实时预览`}
            loading="lazy"
            referrerPolicy="no-referrer"
            allow="clipboard-read; clipboard-write; fullscreen"
            className="h-[min(62svh,600px)] w-full bg-white"
          />
        ) : (
          <img
            src={project.image}
            alt={project.imageAlt}
            width={1280}
            height={800}
            className="aspect-[16/10] w-full object-cover object-top"
          />
        )}
      </div>
      {previewMode === 'live' && project.liveUrl && (
        <p className="mt-2.5 text-xs leading-relaxed text-ink-muted">
          若站点策略导致内嵌预览无法加载，请点击下方「打开在线演示」在新标签页访问。
        </p>
      )}
    </>
  )
}

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  const closeAnimated = useCallback(async () => {
    const dialog = dialogRef.current
    if (!dialog || !dialog.open) return
    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '')
      const anims = dialog.getAnimations({ subtree: true })
      if (anims.length > 0) {
        await Promise.race([
          Promise.allSettled(anims.map((animation) => animation.finished)),
          new Promise((resolve) => window.setTimeout(resolve, 400)),
        ])
      }
      if (!dialog.hasAttribute('data-closing')) return
      dialog.removeAttribute('data-closing')
    }
    dialog.close()
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (project) {
      dialog.removeAttribute('data-closing')
      if (!dialog.open) dialog.showModal()
    } else if (dialog.open) {
      dialog.close()
    }
  }, [project])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleCancel = (event: Event) => {
      event.preventDefault()
      void closeAnimated()
    }

    const handleClose = () => {
      onClose()
    }

    const handleBackdropFallback = (event: MouseEvent) => {
      if ('closedBy' in HTMLDialogElement.prototype) return
      if (event.target !== dialog) return
      const rect = dialog.getBoundingClientRect()
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      if (!inside) void closeAnimated()
    }

    dialog.addEventListener('cancel', handleCancel)
    dialog.addEventListener('close', handleClose)
    dialog.addEventListener('click', handleBackdropFallback)
    return () => {
      dialog.removeEventListener('cancel', handleCancel)
      dialog.removeEventListener('close', handleClose)
      dialog.removeEventListener('click', handleBackdropFallback)
    }
  }, [closeAnimated, onClose])

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="case-dialog-title"
      className="case-dialog"
    >
      {project && (
        <div className="flex max-h-[90svh] flex-col">
          <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-5 sm:px-8">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-mono tabular-nums text-mist/55">{project.year}</span>
                <span className="text-white/20">/</span>
                <span className="rounded-full bg-white/[0.07] px-2.5 py-0.5 font-medium text-mint shadow-[inset_0_0_0_1px_rgba(143,216,199,0.16)]">
                  {project.statusLabel}
                </span>
                {typeof project.stars === 'number' && project.stars > 0 && (
                  <span className="inline-flex items-center gap-1 font-mono tabular-nums text-mist/75">
                    <Star className="h-3.5 w-3.5 fill-current text-ember" aria-hidden="true" />
                    {project.stars} Stars
                  </span>
                )}
              </div>
              <h2
                id="case-dialog-title"
                className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-porcelain sm:text-3xl"
              >
                {project.name} · {project.cnName}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => void closeAnimated()}
              aria-label="关闭项目详情"
              className="glass-chip inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-mist transition-colors hover:bg-white/10 hover:text-porcelain"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="overflow-y-auto px-4 pb-4 sm:px-5 sm:pb-5">
            <div className="on-paper rounded-[1.4rem] bg-porcelain p-6 text-ink sm:p-8">
              <ProjectPreview key={project.id} project={project} />

              <p className="mt-6 max-w-[68ch] text-[15px] leading-relaxed text-ink-2">
                {project.summary}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
                <div className="md:col-span-7">
                  <h3 className="font-display text-base font-semibold text-ink">核心工程亮点</h3>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-2">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ember"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[1.1rem] bg-surface p-5 md:col-span-5">
                  <h3 className="font-display text-base font-semibold text-ink">架构取舍</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-2">
                    {project.architectureNote}
                  </p>

                  <h4 className="mt-5 font-display text-sm font-semibold text-ink">技术栈</h4>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-porcelain px-2.5 py-0.5 font-mono text-xs text-ink-2"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-6 py-4 sm:px-8">
            <span className="text-xs text-mist/60">按 Esc 或点击遮罩外任意区域关闭</span>
            <div className="flex items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="sheen inline-flex items-center gap-1.5 rounded-full bg-porcelain px-4 py-2 text-sm font-semibold text-night no-underline transition-colors hover:bg-white"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  打开在线演示
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-porcelain no-underline shadow-[inset_0_0_0_1px_rgba(228,239,235,0.22)] transition-colors hover:bg-white/10"
                >
                  <GitHubMark className="h-4 w-4" />
                  查看 GitHub 仓库
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
