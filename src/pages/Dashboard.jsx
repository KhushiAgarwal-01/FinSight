import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import {
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { SpendingCategoryLegend } from '../components/charts/SpendingCategoryLegend'
import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import {
  balanceTrend,
  formatCurrency,
  formatCurrencyFull,
  pieColors,
  spendingByCategory,
  summary,
} from '../data/mockFinance'
import { selectAllTransactions } from '../features/transactions/transactionsSlice'
import { setBudgetCap, selectBudgetCaps } from '../features/budgets/budgetsSlice'
import { selectIsAdmin } from '../features/user/userSlice'
import { BUDGET_KEYS, getBudgetMonthPrefix, spentByBudgetBucket } from '../utils/budgets'

function GlassCard({ card, cardLift, fadeIn }) {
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
    <motion.div
      variants={fadeIn}
      {...cardLift}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        '--x': `${mousePosition.x}px`,
        '--y': `${mousePosition.y}px`,
      }}
    >
      <div
        className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${card.gradient} p-5 text-white shadow-lg shadow-slate-900/10 transition-all duration-300 hover:shadow-2xl hover:shadow-sky-900/20 dark:shadow-slate-950/40 ${
          isHovered ? 'glass-card-hover' : ''
        }`}
      >
        {/* Strong glass glow effect with contrasting colors */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(circle at var(--x) var(--y), 
              rgba(255, 255, 255, 0.4) 0%, 
              rgba(255, 255, 255, 0.25) 15%, 
              rgba(255, 255, 255, 0.15) 30%, 
              rgba(147, 51, 234, 0.1) 50%, 
              transparent 70%)`,
          }}
          aria-hidden
        />
        {/* Additional contrasting glow */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(circle at var(--x) var(--y), 
              rgba(59, 130, 246, 0.2) 0%, 
              rgba(139, 92, 246, 0.15) 25%, 
              rgba(236, 72, 153, 0.1) 50%, 
              transparent 75%)`,
          }}
          aria-hidden
        />
        {/* Existing blur effect */}
        <div
          className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/10 blur-2xl transition-opacity duration-300 group-hover:opacity-80"
          aria-hidden
        />
        <div className="relative flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/80">{card.title}</p>
            <p className="mt-2 text-2xl font-bold tracking-tight sm:text-[1.65rem]">{card.value}</p>
            <p className="mt-1.5 text-xs text-white/75">{card.hint}</p>
          </div>
          <div className="shrink-0 rounded-xl bg-white/15 p-2.5 ring-1 ring-white/20 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 backdrop-blur-sm group-hover:bg-white/30 group-hover:ring-white/50">
            {card.icon}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function GlassChartWrapper({ children, className = "" }) {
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
    <div
      className={`relative ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        '--x': `${mousePosition.x}px`,
        '--y': `${mousePosition.y}px`,
      }}
    >
      {/* Strong chart glow effect */}
      <div
        className={`pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 ${isHovered ? 'opacity-100' : ''}`}
        style={{
          background: `radial-gradient(circle at var(--x) var(--y), 
            rgba(255, 255, 255, 0.15) 0%, 
            rgba(59, 130, 246, 0.12) 20%, 
            rgba(139, 92, 246, 0.08) 40%, 
            rgba(236, 72, 153, 0.05) 60%, 
            transparent 80%)`,
        }}
        aria-hidden
      />
      {children}
    </div>
  )
}

function GlassBudgetCard({ key: cardKey, cap, spent, remaining, over, pct, barColor, isAdmin, dispatch, i, cardLift }) {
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
    <motion.div
      key={cardKey}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: i * 0.04, duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      {...cardLift}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        '--x': `${mousePosition.x}px`,
        '--y': `${mousePosition.y}px`,
      }}
      className={`relative rounded-2xl border bg-white p-5 shadow-[var(--shadow-card)] transition-all duration-300 hover:shadow-[var(--shadow-card-hover)] dark:bg-slate-900/80 ${
        over ? 'border-rose-300/80 dark:border-rose-500/50' : 'border-slate-100/90 dark:border-slate-800'
      } ${isHovered ? 'glass-budget-hover' : ''}`}
    >
      {/* Strong budget card glow effect */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at var(--x) var(--y), 
            rgba(255, 255, 255, 0.2) 0%, 
            rgba(59, 130, 246, 0.15) 20%, 
            rgba(139, 92, 246, 0.1) 40%, 
            rgba(236, 72, 153, 0.08) 60%, 
            transparent 80%)`,
        }}
        aria-hidden
      />
      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{cardKey}</p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Spent <span className="font-semibold text-slate-800 dark:text-slate-200">{formatCurrency(spent)}</span>
          </p>
        </div>
        {isAdmin ? (
          <label className="flex shrink-0 flex-col items-end gap-0.5 text-right">
            <span className="text-[10px] font-medium uppercase tracking-wide text-slate-400">Cap</span>
            <input
              type="number"
              min={0}
              step={1}
              value={cap}
              onChange={(e) => dispatch(setBudgetCap({ key: cardKey, value: Number(e.target.value) || 0 }))}
              className="w-24 rounded-lg border border-slate-200 bg-white px-2 py-1 text-right text-sm font-semibold text-slate-800 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
            />
          </label>
        ) : (
          <p className="text-right text-xs text-slate-500 dark:text-slate-400">
            Cap{' '}
            <span className="block font-semibold text-slate-800 dark:text-slate-200">{formatCurrency(cap)}</span>
          </p>
        )}
      </div>

      <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
        <motion.div
          className={`h-full rounded-full ${barColor}`}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className={over ? 'font-semibold text-rose-600 dark:text-rose-400' : 'text-slate-600 dark:text-slate-300'}>
          {over ? `Over by ${formatCurrency(spent - cap)}` : `Remaining ${formatCurrency(remaining)}`}
        </span>
        {over ? (
          <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[11px] font-bold text-rose-800 dark:bg-rose-950/50 dark:text-rose-200">
            Budget exceeded
          </span>
        ) : null}
      </div>
    </motion.div>
  )
}

const cardLift = {
  whileHover: { y: -4, transition: { type: 'spring', stiffness: 400, damping: 28 } },
}

const stagger = {
  visible: { transition: { staggerChildren: 0.05 } },
}

const fadeIn = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
}

const summaryCards = [
  {
    key: 'balance',
    title: 'Total Balance',
    value: formatCurrencyFull(summary.totalBalance),
    hint: '+2.4% vs last month',
    gradient: 'from-sky-500 via-sky-600 to-cyan-700',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.25} stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a2.25 2.25 0 0 0-2.25-2.25H15a3 3 0 1 1-6 0H5.25A2.25 2.25 0 0 0 3 12m18 0v6a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 18v-6m18 0V9M3 12V9m18 3a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 12" />
      </svg>
    ),
  },
  {
    key: 'income',
    title: 'Total Income',
    value: formatCurrency(summary.totalIncome),
    hint: 'Recurring + one-time',
    gradient: 'from-emerald-500 via-teal-600 to-cyan-700',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.25} stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" />
      </svg>
    ),
  },
  {
    key: 'expenses',
    title: 'Total Expenses',
    value: formatCurrency(summary.totalExpenses),
    hint: 'On track vs budget',
    gradient: 'from-rose-500 via-orange-500 to-amber-600',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.25} stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6 9 12.75l4.286-4.286a11.948 11.948 0 0 1 4.306-6.648l2.746-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" />
      </svg>
    ),
  },
  {
    key: 'savings',
    title: 'Savings Rate',
    value: `${summary.savingsRate}%`,
    hint: 'Of after-tax income',
    gradient: 'from-violet-500 via-indigo-600 to-sky-700',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.25} stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12h-3V8.5a2.5 2.5 0 0 1 2.5-2.5H12Zm6 0v12h-3v-7a2.5 2.5 0 0 1 2.5-2.5H18ZM6 18V9a2.25 2.25 0 0 1 2.25-2.25h.75A2.25 2.25 0 0 1 11.25 9v9H6Z" />
      </svg>
    ),
  },
]

function BalanceTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  const v = payload[0]?.value
  return (
    <div className="rounded-xl border border-slate-200/80 bg-white/95 px-3 py-2 text-sm shadow-lg backdrop-blur-sm dark:border-slate-600 dark:bg-slate-800/95">
      <p className="font-medium text-slate-900 dark:text-slate-100">{label}</p>
      <p className="text-sky-600 dark:text-sky-400">{formatCurrencyFull(Number(v))}</p>
    </div>
  )
}

function PieTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const { name, value } = payload[0]
  const total = spendingByCategory.reduce((s, x) => s + x.value, 0)
  const pct = total ? ((value / total) * 100).toFixed(1) : '0'
  return (
    <div className="rounded-xl border border-slate-200/80 bg-white/95 px-3 py-2 text-sm shadow-lg backdrop-blur-sm dark:border-slate-600 dark:bg-slate-800/95">
      <p className="font-medium text-slate-900 dark:text-slate-100">{name}</p>
      <p className="text-slate-600 dark:text-slate-300">
        {formatCurrency(value)} · {pct}%
      </p>
    </div>
  )
}

function formatDisplayDate(iso) {
  const d = new Date(`${iso}T12:00:00`)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export function Dashboard() {
  const dispatch = useAppDispatch()
  const items = useAppSelector(selectAllTransactions)
  const caps = useAppSelector(selectBudgetCaps)
  const isAdmin = useAppSelector(selectIsAdmin)

  const monthPrefix = useMemo(() => getBudgetMonthPrefix(items), [items])
  const spent = useMemo(() => spentByBudgetBucket(items, monthPrefix), [items, monthPrefix])

  const recentFive = useMemo(() => {
    const copy = [...items]
    copy.sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
    return copy.slice(0, 5)
  }, [items])

  const hasAnyTransactions = items.length > 0

  return (
    <div className="space-y-8">
      <motion.div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4" initial="hidden" animate="visible" variants={stagger}>
        {summaryCards.map((card) => (
          <GlassCard key={card.key} card={card} cardLift={cardLift} fadeIn={fadeIn} />
        ))}
      </motion.div>

      <div className="flex flex-col gap-8 xl:flex-row xl:items-start">
        <div className="min-w-0 flex-1 space-y-8">
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
          >
            <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">Budget tracking</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Spent vs caps · month <span className="font-medium text-slate-700 dark:text-slate-300">{monthPrefix}</span>
                </p>
              </div>
            </div>

            {!hasAnyTransactions ? (
              <div className="rounded-2xl border border-dashed border-slate-200/90 bg-slate-50/80 px-6 py-12 text-center dark:border-slate-700 dark:bg-slate-900/40">
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">No transactions yet</p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Add activity to see budgets and spending by category.</p>
                <Link
                  to="/transactions"
                  className="mt-4 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-sky-600 to-cyan-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition hover:from-sky-500 hover:to-cyan-500"
                >
                  Go to transactions
                </Link>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {BUDGET_KEYS.map((key, i) => {
                  const cap = caps[key] ?? 0
                  const s = spent[key] ?? 0
                  const remaining = Math.max(0, cap - s)
                  const over = s > cap
                  const pct = cap > 0 ? Math.min(100, (s / cap) * 100) : 0
                  const barColor = over ? 'bg-rose-500' : pct > 85 ? 'bg-amber-400' : 'bg-emerald-500'

                  return (
                    <GlassBudgetCard
                      key={key}
                      cardKey={key}
                      cap={cap}
                      spent={s}
                      remaining={remaining}
                      over={over}
                      pct={pct}
                      barColor={barColor}
                      isAdmin={isAdmin}
                      dispatch={dispatch}
                      i={i}
                      cardLift={cardLift}
                    />
                  )
                })}
              </div>
            )}
          </motion.section>

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
            <motion.section
              className="xl:col-span-3"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <GlassChartWrapper className="rounded-2xl border border-slate-100/90 bg-white p-5 shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-card-hover)] dark:border-slate-800 dark:bg-slate-900/80 sm:p-6">
                <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">Balance trend</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">6-month closing balance</p>
                  </div>
                  <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">+16.8% period growth</span>
                </div>
                <motion.div
                  className="h-[min(22rem,55vh)] w-full min-h-[260px]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.12, duration: 0.45 }}
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={balanceTrend} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                      <XAxis dataKey="period" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} dy={8} />
                      <YAxis
                        tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                        tick={{ fill: '#64748b', fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
                        width={48}
                      />
                      <Tooltip content={<BalanceTooltip />} cursor={{ stroke: '#bae6fd', strokeWidth: 1 }} animationDuration={200} />
                      <Line
                        type="monotone"
                        dataKey="balance"
                        name="Balance"
                        stroke="#0284c7"
                        strokeWidth={2.5}
                        dot={{ fill: '#0ea5e9', strokeWidth: 2, stroke: '#fff', r: 4 }}
                        activeDot={{ r: 6, strokeWidth: 2, stroke: '#fff' }}
                        animationDuration={900}
                        animationEasing="ease-out"
                        isAnimationActive
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </motion.div>
              </GlassChartWrapper>
            </motion.section>

            <motion.section
              className="xl:col-span-2"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: 0.06 }}
            >
              <GlassChartWrapper className="rounded-2xl border border-slate-100/90 bg-white p-5 shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-card-hover)] dark:border-slate-800 dark:bg-slate-900/80 sm:p-6">
                <div className="mb-2">
                  <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">Spending by category</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">This month</p>
                </div>
                <motion.div
                  className="flex h-[min(24rem,58vh)] w-full min-h-[300px] flex-col overflow-hidden"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.14, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="min-h-0 flex-1 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart margin={{ top: 4, right: 4, left: 4, bottom: 4 }}>
                        <Pie
                          data={spendingByCategory}
                          cx="50%"
                          cy="48%"
                          innerRadius={48}
                          outerRadius={78}
                          paddingAngle={3}
                          dataKey="value"
                          nameKey="name"
                          animationBegin={0}
                          animationDuration={800}
                          animationEasing="ease-out"
                        >
                          {spendingByCategory.map((_, i) => (
                            <Cell key={spendingByCategory[i].name} fill={pieColors[i % pieColors.length]} stroke="#fff" strokeWidth={2} />
                          ))}
                        </Pie>
                        <Tooltip content={<PieTooltip />} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <SpendingCategoryLegend data={spendingByCategory} />
                </motion.div>
              </GlassChartWrapper>
            </motion.section>
          </div>
        </div>

        <motion.aside
          className="w-full shrink-0 xl:sticky xl:top-24 xl:w-80"
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
        >
          <div className="rounded-2xl border border-slate-100/90 bg-white p-5 shadow-[var(--shadow-card)] dark:border-slate-800 dark:bg-slate-900/80">
            <div className="mb-4">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">Recent activity</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">Latest 5 transactions</p>
            </div>

            {!hasAnyTransactions ? (
              <div className="rounded-xl border border-dashed border-slate-200 py-10 text-center dark:border-slate-700">
                <p className="text-sm text-slate-500 dark:text-slate-400">No activity to show</p>
                <Link to="/transactions" className="mt-2 inline-block text-sm font-semibold text-sky-600 dark:text-sky-400">
                  Add transactions
                </Link>
              </div>
            ) : (
              <ul className="space-y-3">
                {recentFive.map((t, idx) => {
                  const income = t.type === 'income'
                  return (
                    <motion.li
                      key={t.id}
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * idx, duration: 0.28 }}
                      whileHover={{ x: 2 }}
                      className="rounded-xl border border-slate-100/90 bg-slate-50/50 px-3 py-3 transition-colors dark:border-slate-800 dark:bg-slate-800/40"
                    >
                      <p className="line-clamp-2 text-sm font-medium text-slate-900 dark:text-slate-100">{t.description}</p>
                      <div className="mt-1.5 flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span>{formatDisplayDate(t.date)}</span>
                        <span className={`font-bold tabular-nums ${income ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                          {income ? '+' : '−'}
                          {formatCurrencyFull(Math.abs(t.amount)).replace(/^-/, '')}
                        </span>
                      </div>
                    </motion.li>
                  )
                })}
              </ul>
            )}

            <Link
              to="/transactions"
              className="mt-4 flex w-full items-center justify-center rounded-xl border border-slate-200/90 bg-white py-2.5 text-sm font-semibold text-slate-700 transition hover:border-sky-200 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-700 dark:hover:text-sky-300"
            >
              View all transactions
            </Link>
          </div>
        </motion.aside>
      </div>
    </div>
  )
}
