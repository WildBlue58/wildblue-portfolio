import { motion } from 'motion/react'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { CRAFT_STEPS, INTERNSHIPS } from '../data/portfolio'

export function ExperienceAndCraft() {
  return (
    <>
      <section
        id="experience"
        className="on-paper relative overflow-hidden bg-[linear-gradient(180deg,#f3f2ed_0%,#eceae3_100%)] py-24 text-ink sm:py-32"
        aria-label="全栈实习履历"
      >
        <div
          aria-hidden="true"
          className="wall-rings pointer-events-none absolute -top-56 -right-56 h-[760px] w-[760px] opacity-[0.16]"
        />

        <div className="relative mx-auto max-w-[1640px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-balance text-ink sm:text-5xl">
                三段真实生产环境实习
              </h2>
              <p className="mt-3 font-serif text-2xl leading-tight text-sage-deep italic sm:text-3xl">
                《一路向北》— three stops, all shipping.
              </p>
              <p className="mt-4 max-w-[66ch] text-[15px] leading-relaxed text-ink-2">
                三段均深入核心业务主干：独立演进腾讯光子 9.1
                万行核心资产平台、打通工业 MES 并发事务与 3 万行幂等导入、交付万级用户 C
                端 AI 教育多端架构。
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 sm:gap-8 lg:shrink-0">
              <div className="border-t border-line-strong pt-3">
                <p className="font-serif text-3xl leading-none text-sea italic sm:text-4xl">
                  9.1 万行
                </p>
                <p className="mt-2 font-mono text-[11px] text-ink-muted">光子资产平台源码</p>
              </div>
              <div className="border-t border-line-strong pt-3">
                <p className="font-serif text-3xl leading-none text-ink italic sm:text-4xl">
                  506 个
                </p>
                <p className="mt-2 font-mono text-[11px] text-ink-muted">单测 + E2E 门禁</p>
              </div>
              <div className="border-t border-line-strong pt-3">
                <p className="font-serif text-3xl leading-none text-ink italic sm:text-4xl">
                  30,113 行
                </p>
                <p className="mt-2 font-mono text-[11px] text-ink-muted">MES 零失败导入</p>
              </div>
            </div>
          </div>

          <div className="mt-12 space-y-8">
            {INTERNSHIPS.map((item, index) => {
              const isFiveModule = item.modules.length === 5
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className={[
                    'relative overflow-hidden rounded-[1.75rem] p-6 shadow-[0_1px_2px_rgba(32,41,41,0.04),0_24px_46px_-34px_rgba(32,41,41,0.5)] sm:p-8 lg:p-10',
                    item.featured
                      ? 'bg-[linear-gradient(135deg,#fbfaf6_0%,#eef4f2_58%,#e4efeb_100%)]'
                      : 'bg-surface',
                  ].join(' ')}
                >
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                    <div className="flex items-start gap-4 sm:gap-5">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-porcelain shadow-[inset_0_0_0_1px_rgba(32,41,41,0.06)] sm:h-16 sm:w-16">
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
                          <span className="font-serif text-2xl leading-none text-sage-deep italic">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl">
                            {item.company}
                          </h3>
                          <span className="rounded-full bg-porcelain px-2.5 py-0.5 text-xs font-medium text-ink-2 shadow-[inset_0_0_0_1px_rgba(32,41,41,0.08)]">
                            {item.department}
                          </span>
                          {item.featured && (
                            <span className="rounded-full bg-night px-2.5 py-0.5 font-mono text-[11px] font-medium text-porcelain">
                              旗舰工程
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
                          <MapPin className="h-3.5 w-3.5 text-sage-deep" aria-hidden="true" />
                          {item.city}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs text-sea">{item.scaleTag}</span>
                        {item.website && item.websiteLabel && (
                          <a
                            href={item.website}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-0.5 rounded-full bg-porcelain px-2.5 py-0.5 font-mono text-xs text-ink-2 no-underline shadow-[inset_0_0_0_1px_rgba(32,41,41,0.1)] transition-colors hover:bg-sea hover:text-porcelain"
                          >
                            {item.websiteLabel}
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  <p className="mt-6 max-w-[92ch] text-[15px] leading-relaxed text-ink-2">
                    {item.overview}
                  </p>

                  <div
                    className={[
                      'mt-6 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2',
                      item.metrics.length === 4 ? 'xl:grid-cols-4' : 'xl:grid-cols-3',
                    ].join(' ')}
                  >
                    {item.metrics.map((metric) => (
                      <div key={metric.value + metric.label} className="border-t border-line pt-3">
                        <p className="font-display text-xl font-semibold tracking-[-0.02em] tabular-nums text-sea sm:text-2xl">
                          {metric.value}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-ink-2">{metric.label}</p>
                      </div>
                    ))}
                  </div>

                  <div
                    className={[
                      'mt-6 grid grid-cols-1 gap-x-7 gap-y-5',
                      isFiveModule ? 'lg:grid-cols-6' : 'lg:grid-cols-3',
                    ].join(' ')}
                  >
                    {item.modules.map((module, moduleIndex) => (
                      <div
                        key={module.title}
                        className={[
                          'border-t border-line pt-4',
                          isFiveModule
                            ? moduleIndex < 2
                              ? 'lg:col-span-3'
                              : 'lg:col-span-2'
                            : '',
                        ].join(' ')}
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="font-serif text-xl leading-none text-ember-ink italic">
                            {String(moduleIndex + 1).padStart(2, '0')}
                          </span>
                          <h4 className="font-display text-base font-semibold tracking-[-0.015em] text-ink">
                            {module.title}
                          </h4>
                        </div>
                        <p className="mt-2.5 text-sm leading-relaxed text-ink-2">
                          {module.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-line pt-5">
                    <span className="mr-1 font-mono text-[11px] tracking-wider text-ink-muted uppercase">
                      STACK
                    </span>
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-porcelain px-3 py-1 font-mono text-xs text-ink-2"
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

      <section
        className="on-paper bg-[#eceae3] py-24 text-ink sm:py-32"
        aria-label="工程交付方法论"
      >
        <div className="mx-auto max-w-[1640px] px-5 sm:px-8 lg:px-12">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-balance text-ink sm:text-4xl">
            从需求到上线的三步交付习惯
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-10">
            {CRAFT_STEPS.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between border-t border-line-strong pt-5"
              >
                <div>
                  <span className="font-serif text-4xl leading-none text-ember-ink italic">
                    {step.index}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.015em] text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-sea">{step.lead}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-2">{step.detail}</p>
                </div>
                <p className="mt-6 border-t border-line pt-4 font-mono text-xs text-ink-muted">
                  {step.artifact}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
