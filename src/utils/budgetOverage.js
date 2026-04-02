import { BUDGET_KEYS, getBudgetMonthPrefix, spentByBudgetBucket } from './budgets'

/** @returns {string[]} bucket keys where spent > cap */
export function getOverBudgetBuckets(transactions, caps) {
  const month = getBudgetMonthPrefix(transactions)
  const spent = spentByBudgetBucket(transactions, month)
  return BUDGET_KEYS.filter((k) => spent[k] > (caps[k] ?? 0))
}
