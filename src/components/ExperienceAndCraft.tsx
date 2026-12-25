import { motion } from 'motion/react'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { CRAFT_STEPS, INTERNSHIPS } from '../data/portfolio'

export function ExperienceAndCraft() {
  return (
    <>
      {/* Internships */}
      <section
        id="experience"
        className="border-t border-line bg-surface py-24 sm:py-32"
        aria-label="全栈实习履历"
      >
        <div className="mx-auto max-w-[1640px] px-5 sm:px-8 lg:px-12">
          {/* Section Header */}
          <div className="flex flex-col gap-6 border-b border-line pb-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-xs tracking-[0.14em] text-cobalt uppercase">
                PRODUCTION ENGINEERING DOSSIER · 03 INTERNSHIPS
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.025em] text-balance text-ink sm:text-5xl">
                三段真实生产环境实习
              </h2>
              <p className="mt-4 max-w-[66ch] text-[15px] leading-relaxed text-ink-2">
                三段均深入核心业务主干：独立演进腾讯光子 9.1 万行核心资产平台、打通工业 MES 并发事务与 3 万行幂等导入、交付万级用户 C 端 AI 教育多端架构。
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 sm:gap-6 lg:shrink-0">
              <div className="border-l border-line pl-4">
                <p className="font-display text-2xl font-semibold tabular-nums text-cobalt sm:text-3xl">
                  9.1 万行
                </p>
                <p className="mt-1 font-mono text-xs text-ink-muted">光子资产平台源码</p>
              </div>
              <div className="border-l border-line pl-4">
                <p className="font-display text-2xl font-semibold tabular-nums text-ink sm:text-3xl">
                  506 个
                </p>
                <p className="mt-1 font-mono text-xs text-ink-muted">单测 + E2E 门禁</p>
              </div>
              <div className="border-l border-line pl-4">
                <p className="font-display text-2xl font-semibold tabular-nums text-ink sm:text-3xl">
                  30,113 行
                </p>
                <p className="mt-1 font-mono text-xs text-ink-muted">MES 零失败导入</p>
              </div>
            </div>
          </div>

          {/* Full-Scale Expanded Dossier Cards */}
          <div className="mt-10 space-y-8">
            {INTERNSHIPS.map((item, idx) => {
              const isFiveModule = item.modules.length === 5
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className={[
                    'relative overflow-hidden rounded-3xl border bg-canvas/55 p-6 sm:p-8 lg:p-10',
                    item.featured
                      ? 'border-cobalt/35 shadow-[0_14px_40px_rgba(27,60,240,0.08)]'
                      : 'border-line',
                  ].join(' ')}
                >
                  {item.featured && (
                    <div
                      className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-cobalt"
                      aria-hidden="true"
                    />
                  )}

                  {/* Card Header: Logo + Company + Meta */}
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                    <div className="flex items-start gap-4 sm:gap-5">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-line bg-surface shadow-[0_2px_10px_rgba(13,17,23,0.06)] sm:h-16 sm:w-16">
                        <img
                          src={item.logo}
                          alt={item.logoAlt}
                          width={36}
                          height={36}
                          loading="lazy"
                          className="h-9 w-9 object-contain sm:h-10 sm:w-10"
                        />
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                          <span className="font-mono text-xs font-semibold tabular-nums text-cobalt">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl">
                            {item.company}
                          </h3>
                          <span className="rounded-full border border-line bg-surface px-2.5 py-0.5 text-xs font-medium text-ink-2">
                            {item.department}
                          </span>
                          {item.featured && (
                            <span className="rounded-full bg-cobalt px-2.5 py-0.5 font-mono text-[11px] font-medium text-white">
                              当前在职 · 旗舰工程
                            </span>
                          )}
                        </div>

                        <p className="mt-1.5 text-base font-medium text-ink sm:text-lg">
                          {item.product}
                          <span className="mx-2 text-line-strong">/</span>
                          <span className="text-ink-2">{item.role}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 lg:flex-col lg:items-end lg:gap-1.5">
                      <div className="inline-flex items-center gap-2 font-mono text-xs font-medium tabular-nums text-ink sm:text-sm">
                        <span>{item.period}</span>
                        <span className="text-line-strong">·</span>
                        <span className="inline-flex items-center gap-1 text-ink-2">
                          <MapPin className="h-3.5 w-3.5 text-cobalt" aria-hidden="true" />
                          {item.city}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs text-cobalt">{item.scaleTag}</span>
                        {item.website && item.websiteLabel && (
                          <a
                            href={item.website}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-0.5 rounded-full border border-line bg-surface px-2.5 py-0.5 font-mono text-xs text-ink-2 transition-colors hover:border-cobalt hover:text-cobalt"
                          >
                            {item.websiteLabel}
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Overview */}
                  <p className="mt-6 max-w-[92ch] text-[15px] leading-relaxed text-ink-2">
                    {item.overview}
                  </p>

                  {/* Hard Quantitative Metrics Strip */}
                  <div
                    className={[
                      'mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2',
                      item.metrics.length === 4 ? 'xl:grid-cols-4' : 'xl:grid-cols-3',
                    ].join(' ')}
                  >
                    {item.metrics.map((metric) => (
                      <div
                        key={metric.value + metric.label}
                        className="rounded-2xl border border-line bg-surface px-4 py-3.5"
                      >
                        <p className="font-display text-xl font-semibold tracking-[-0.02em] tabular-nums text-cobalt sm:text-2xl">
                          {metric.value}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-ink-2">{metric.label}</p>
                      </div>
                    ))}
                  </div>

                  {/* Engineering Architecture Modules */}
                  <div
                    className={[
                      'mt-6 grid grid-cols-1 gap-4',
                      isFiveModule ? 'lg:grid-cols-6' : 'lg:grid-cols-3',
                    ].join(' ')}
                  >
                    {item.modules.map((mod, mIdx) => (
                      <div
                        key={mod.title}
                        className={[
                          'flex flex-col rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-cobalt/35',
                          isFiveModule
                            ? mIdx < 2
                              ? 'lg:col-span-3'
                              : 'lg:col-span-2'
                            : '',
                        ].join(' ')}
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-cobalt/10 font-mono text-[11px] font-semibold tabular-nums text-cobalt">
                            {String(mIdx + 1).padStart(2, '0')}
                          </span>
                          <h4 className="font-display text-base font-semibold tracking-[-0.015em] text-ink">
                            {mod.title}
                          </h4>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-ink-2">{mod.detail}</p>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Footer */}
                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-line pt-5">
                    <span className="mr-1 font-mono text-[11px] tracking-wider text-ink-muted uppercase">
                      STACK
                    </span>
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-ink-2"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Three-step unfolding engineering craft process */}
      <section
        className="mx-auto max-w-[1640px] px-5 py-24 sm:px-8 lg:px-12 sm:py-32"
        aria-label="工程交付方法论"
      >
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
