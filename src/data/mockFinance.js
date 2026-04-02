/** Mock dashboard figures — replace with API data later */
export const summary = {
  totalBalance: 24580,
  totalIncome: 8420,
  totalExpenses: 3105,
  /** 0–100 */
  savingsRate: 18.4,
}

/** Last 6 months — balance trend */
export const balanceTrend = [
  { period: 'Jan', balance: 21040 },
  { period: 'Feb', balance: 21680 },
  { period: 'Mar', balance: 22150 },
  { period: 'Apr', balance: 22890 },
  { period: 'May', balance: 23620 },
  { period: 'Jun', balance: 24580 },
]

/** Spending by category (monthly, USD) */
export const spendingByCategory = [
  { name: 'Housing', value: 1450 },
  { name: 'Food & dining', value: 620 },
  { name: 'Transport', value: 340 },
  { name: 'Subscriptions', value: 185 },
  { name: 'Shopping', value: 310 },
  { name: 'Other', value: 200 },
]

export const pieColors = [
  '#0ea5e9',
  '#06b6d4',
  '#8b5cf6',
  '#f59e0b',
  '#ec4899',
  '#64748b',
]

export function formatCurrency(n) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(n)
}

export function formatCurrencyFull(n) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n)
}

/** Derived + mock fields for Insights page */
const spendTotal = spendingByCategory.reduce((s, c) => s + c.value, 0)
const top = spendingByCategory.reduce((best, c) => (c.value > best.value ? c : best), spendingByCategory[0])

export const insightsMetrics = {
  highestCategory: {
    name: top.name,
    amount: top.value,
    shareOfSpending: spendTotal ? Math.round((top.value / spendTotal) * 1000) / 10 : 0,
  },
  monthlyComparison: {
    label: 'Spending',
    periodLabel: 'This month vs last',
    current: summary.totalExpenses,
    previous: 3340,
    /** Negative = spent less than prior period */
    pctVsPrior: Math.round(((summary.totalExpenses - 3340) / 3340) * 1000) / 10,
  },
  totalTransactions: 47,
}
