import { GoalsSection } from '../components/goals/GoalsSection'
import { formatCurrency, insightsMetrics, summary } from '../data/mockFinance'
import { useState } from 'react'

function GlassInsightsCard({ card, i }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  return (
    <article
      className={`group relative overflow-hidden rounded-2xl border border-slate-100/90 bg-gradient-to-br ${card.accent} to-white p-5 shadow-[var(--shadow-card)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-slate-200/90 hover:shadow-[var(--shadow-card-hover)] dark:border-slate-800 dark:to-slate-900/90 dark:hover:border-slate-700 sm:p-6 ${
        isHovered ? 'glass-insights-hover' : ''
      }`}
      style={{ 
        animationDelay: `${80 + i * 70}ms`,
        '--x': `${mousePosition.x}px`,
        '--y': `${mousePosition.y}px`,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Strong glass glow effect with contrasting colors */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at var(--x) var(--y), 
            rgba(255, 255, 255, 0.35) 0%, 
            rgba(255, 255, 255, 0.2) 15%, 
            rgba(255, 255, 255, 0.1) 30%, 
            rgba(59, 130, 246, 0.15) 50%, 
            rgba(139, 92, 246, 0.08) 70%, 
            transparent 85%)`,
        }}
        aria-hidden
      />
      {/* Additional contrasting glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at var(--x) var(--y), 
            rgba(236, 72, 153, 0.12) 0%, 
            rgba(168, 85, 247, 0.08) 25%, 
            rgba(34, 197, 94, 0.06) 50%, 
            transparent 75%)`,
        }}
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgb(255_255_255_/_0.65),transparent_55%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div
        className="animate-fade-in-up relative flex flex-col"
        style={{ animationDelay: `${80 + i * 70}ms` }}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{card.title}</h3>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{card.subtitle}</p>
          </div>
          <div
            className={`shrink-0 rounded-xl p-2.5 ring-1 transition-all duration-300 ease-out group-hover:scale-110 group-hover:rotate-3 backdrop-blur-sm group-hover:bg-opacity-80 group-hover:ring-opacity-80 ${card.iconWrap}`}
          >
            {card.icon}
          </div>
        </div>
        <div className="relative mt-4">{card.content(insightsMetrics)}</div>
      </div>
    </article>
  )
}

const cards = [
  {
    key: 'category',
    title: 'Highest spending',
    subtitle: 'Largest category this month',
    accent: 'from-amber-500/10 to-orange-500/5',
    iconWrap: 'bg-amber-50 text-amber-700 ring-amber-200/60',
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z"
        />
      </svg>
    ),
    content: (m) => (
      <>
        <p className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-[1.65rem]">{m.highestCategory.name}</p>
        <p className="mt-1 text-lg font-semibold text-slate-700 dark:text-slate-200">{formatCurrency(m.highestCategory.amount)}</p>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{m.highestCategory.shareOfSpending}% of monthly spend</p>
      </>
    ),
  },
  {
    key: 'comparison',
    title: 'Monthly comparison',
    subtitle: insightsMetrics.monthlyComparison.periodLabel,
    accent: 'from-sky-500/10 to-cyan-500/5',
    iconWrap: 'bg-sky-50 text-sky-700 ring-sky-200/60',
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z"
        />
      </svg>
    ),
    content: (m) => {
      const down = m.monthlyComparison.pctVsPrior <= 0
      return (
        <>
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-[1.65rem]">
              {formatCurrency(m.monthlyComparison.current)}
            </span>
            <span
              className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ${
                down ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300' : 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300'
              }`}
            >
              {down ? '↓' : '↑'} {Math.abs(m.monthlyComparison.pctVsPrior)}% vs prior
            </span>
          </div>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Last month: {formatCurrency(m.monthlyComparison.previous)} · {m.monthlyComparison.label}
          </p>
        </>
      )
    },
  },
  {
    key: 'transactions',
    title: 'Total transactions',
    subtitle: 'All accounts · last 30 days',
    accent: 'from-violet-500/10 to-indigo-500/5',
    iconWrap: 'bg-violet-50 text-violet-700 ring-violet-200/60',
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 12h.007v.008H3.75V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm-.375 5.25h.007v.008H3.75v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
        />
      </svg>
    ),
    content: (m) => (
      <>
        <p className="text-2xl font-bold tracking-tight text-slate-900 tabular-nums dark:text-slate-100 sm:text-[1.65rem]">{m.totalTransactions}</p>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Average {Math.round(m.totalTransactions / 4.3)} per week</p>
      </>
    ),
  },
  {
    key: 'savings',
    title: 'Savings rate',
    subtitle: 'Of after-tax income',
    accent: 'from-emerald-500/10 to-teal-500/5',
    iconWrap: 'bg-emerald-50 text-emerald-700 ring-emerald-200/60',
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 6v12m-3-2.818.879.879v1.318H9.75v-1.318l.879-.879m0 0a3.753 3.753 0 1 1 5.304 0m0-.879.879-.879V12M14.25 9V7.5a4.5 4.5 0 1 1-9 0V9"
        />
      </svg>
    ),
    content: () => {
      const rate = summary.savingsRate
      return (
        <>
          <p className="text-2xl font-bold tracking-tight text-slate-900 tabular-nums dark:text-slate-100 sm:text-[1.65rem]">{rate}%</p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-[width] duration-700 ease-out"
              style={{ width: `${Math.min(rate, 100)}%` }}
            />
          </div>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Target 15% · you are above goal</p>
        </>
      )
    },
  },
]

export function Insights() {
  return (
    <div className="space-y-10">
      <header className="animate-fade-in-up rounded-2xl border border-sky-100/90 bg-gradient-to-br from-sky-50 via-white to-cyan-50/60 p-6 shadow-[var(--shadow-card)] transition-colors dark:border-sky-900/50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wide text-sky-800 dark:text-sky-300">Insights</p>
        <h1 className="mt-2 text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-2xl">Signals from your money</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Key metrics at a glance.
        </p>
      </header>

      <section aria-labelledby="insights-metrics-heading">
        <h2 id="insights-metrics-heading" className="sr-only">
          Insight metrics
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map((card, i) => (
            <GlassInsightsCard key={card.key} card={card} i={i} />
          ))}
        </div>
      </section>

      <GoalsSection />
    </div>
  )
}
