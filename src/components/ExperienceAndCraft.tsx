import { useState } from 'react'
import { motion } from 'motion/react'
import { Building2, ChevronDown } from 'lucide-react'
import { CRAFT_STEPS, INTERNSHIPS } from '../data/portfolio'

export function ExperienceAndCraft() {
  const [openId, setOpenId] = useState<string>(INTERNSHIPS[0].id)

  return (
    <>
      {/* Internships */}
      <section
        id="experience"
        className="border-t border-line bg-surface py-24 sm:py-32"
        aria-label="全栈实习履历"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-balance text-ink sm:text-4xl">
                三段真实生产环境实习
              </h2>
              <p className="mt-4 max-w-[38ch] text-[15px] leading-relaxed text-ink-2">
                覆盖游戏美术 AI 资产平台、工业制造执行系统与万级用户 C 端教育产品——从前端大型页面重构、Three.js 3D 预览到 PostgreSQL 并发一致性闭环。
              </p>
            </div>

            <div className="divide-y divide-line border-y border-line lg:col-span-8">
              {INTERNSHIPS.map((item) => {
                const isOpen = openId === item.id
                return (
                  <div key={item.id} className="py-6">
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? '' : item.id)}
                      aria-expanded={isOpen}
                      className="group flex w-full items-start justify-between gap-4 text-left"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span className="inline-flex items-center gap-1.5 font-display text-xl font-semibold text-ink transition-colors group-hover:text-cobalt">
                            <Building2 className="h-4 w-4 text-cobalt" aria-hidden="true" />
                            {item.company}
                          </span>
                          <span className="text-sm text-ink-muted">{item.product}</span>
                        </div>
                        <p className="mt-1.5 text-sm text-ink-2">{item.role}</p>
                        <p className="mt-2 font-mono text-xs tabular-nums text-cobalt">
                          {item.impact}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-3 pt-1">
                        <span className="hidden font-mono text-xs tabular-nums text-ink-muted sm:inline">
                          {item.period} · {item.city}
                        </span>
                        <ChevronDown
                          className={[
                            'h-5 w-5 text-ink-muted transition-transform duration-200',
                            isOpen ? 'rotate-180 text-cobalt' : '',
                          ].join(' ')}
                          aria-hidden="true"
                        />
                      </div>
                    </button>

                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="mt-5 pl-0 sm:pl-6"
                      >
                        <p className="mb-3 font-mono text-xs tabular-nums text-ink-muted sm:hidden">
                          {item.period} · {item.city}
                        </p>
                        <ul className="space-y-2.5 text-sm leading-relaxed text-ink-2">
                          {item.bullets.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-2.5">
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt"
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {item.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-line bg-canvas px-2.5 py-0.5 font-mono text-xs text-ink-2"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Three-step unfolding engineering craft process */}
      <section className="mx-auto max-w-[1380px] px-5 py-24 sm:px-8 sm:py-32" aria-label="工程交付方法论">
        <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-balance text-ink sm:text-4xl">
          从需求到上线的三步交付习惯
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {CRAFT_STEPS.map((step, i) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.45, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-7"
            >
              <div>
                <span className="font-mono text-sm font-semibold tabular-nums text-cobalt">
                  {step.index}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.015em] text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-ink">{step.lead}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-2">{step.detail}</p>
              </div>
              <p className="mt-6 border-t border-line pt-4 font-mono text-xs text-ink-muted">
                {step.artifact}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  )
}
