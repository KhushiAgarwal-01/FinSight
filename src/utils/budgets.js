/** Budget buckets → ledger categories (expense side) */
export const BUDGET_TO_CATEGORIES = {
  Food: ['Food & dining'],
  Travel: ['Transport'],
  Shopping: ['Shopping'],
  Bills: ['Housing', 'Subscriptions', 'Healthcare', 'Other'],
}

export const BUDGET_KEYS = ['Food', 'Travel', 'Shopping', 'Bills']

export const DEFAULT_BUDGET_CAPS = {
  Food: 650,
  Travel: 400,
  Shopping: 350,
  Bills: 2000,
}

/** YYYY-MM from latest transaction date, else today */
export function getBudgetMonthPrefix(transactions) {
  if (!transactions.length) return new Date().toISOString().slice(0, 7)
  const sorted = [...transactions].sort((a, b) => b.date.localeCompare(a.date))
  return sorted[0].date.slice(0, 7)
}

/** Sum expense amounts (absolute) per budget bucket for the month */
export function spentByBudgetBucket(transactions, monthPrefix) {
  const spent = {
    Food: 0,
    Travel: 0,
    Shopping: 0,
    Bills: 0,
  }
  for (const t of transactions) {
    if (t.type !== 'expense') continue
    if (!t.date.startsWith(monthPrefix)) continue
    const abs = Math.abs(t.amount)
    for (const key of BUDGET_KEYS) {
      const cats = BUDGET_TO_CATEGORIES[key]
      if (cats.includes(t.category)) {
        spent[key] += abs
        break
      }
    }
  }
  return spent
}
