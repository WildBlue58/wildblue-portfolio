import { useCallback, useEffect, useRef } from 'react'
import { ExternalLink, Star, X } from 'lucide-react'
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
          Promise.allSettled(anims.map((a) => a.finished)),
          new Promise((r) => window.setTimeout(r, 400)),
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

  // Native cancel routing + fallback light-dismiss for browsers lacking closedby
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
        <div className="flex max-h-[88svh] flex-col">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5 sm:px-8">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-mono tabular-nums text-ink-muted">{project.year}</span>
                <span className="text-line">/</span>
                <span className="rounded-full bg-live-soft px-2.5 py-0.5 font-medium text-live">
                  {project.statusLabel}
                </span>
                {typeof project.stars === 'number' && project.stars > 0 && (
                  <span className="inline-flex items-center gap-1 font-mono tabular-nums text-ink-2">
                    <Star className="h-3.5 w-3.5 fill-current text-cobalt" aria-hidden="true" />
                    {project.stars} Stars
                  </span>
                )}
              </div>
              <h2
                id="case-dialog-title"
                className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl"
              >
                {project.name} · {project.cnName}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => void closeAnimated()}
              aria-label="关闭项目详情"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-ink-2 transition-colors hover:border-cobalt hover:text-cobalt"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Scrollable content */}
          <div className="overflow-y-auto px-6 py-6 sm:px-8">
            <div className="overflow-hidden rounded-xl border border-line bg-[#ECEEF2]">
              <img
                src={project.image}
                alt={project.imageAlt}
                width={1280}
                height={800}
                className="aspect-[16/10] w-full object-cover object-top"
              />
            </div>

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
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-line bg-canvas p-5 md:col-span-5">
                <h3 className="font-display text-base font-semibold text-ink">架构取舍</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-2">
                  {project.architectureNote}
                </p>

                <h4 className="mt-5 font-display text-sm font-semibold text-ink">技术栈</h4>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-line bg-surface px-2.5 py-0.5 font-mono text-xs text-ink-2"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Footer actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-canvas px-6 py-4 sm:px-8">
            <span className="text-xs text-ink-muted">按 Esc 或点击遮罩外任意区域关闭</span>
            <div className="flex items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-cobalt px-4 py-2 text-sm font-medium text-white no-underline transition-colors hover:bg-cobalt-deep"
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
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink no-underline transition-colors hover:border-cobalt hover:text-cobalt"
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
