import { createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit'
import { addGoal, updateGoal } from '../features/goals/goalsSlice'
import { pushNotification } from '../features/notifications/notificationsSlice'
import { addTransaction, changeTransactionCategory, updateTransaction } from '../features/transactions/transactionsSlice'
import { getOverBudgetBuckets } from '../utils/budgetOverage'

export const financeListener = createListenerMiddleware()

financeListener.startListening({
  actionCreator: addTransaction,
  effect: (action, api) => {
    const t = action.payload
    api.dispatch(
      pushNotification({
        kind: 'transaction_added',
        title: 'New transaction added',
        body: `${t.type === 'income' ? 'Income' : 'Expense'}: ${t.description} (${t.category})`,
      }),
    )
  },
})

financeListener.startListening({
  matcher: isAnyOf(addTransaction, updateTransaction, changeTransactionCategory),
  effect: (_action, api) => {
    const before = api.getOriginalState()
    const after = api.getState()
    const overBefore = getOverBudgetBuckets(before.transactions.items, before.budgets.caps)
    const overAfter = getOverBudgetBuckets(after.transactions.items, after.budgets.caps)
    const newly = overAfter.filter((k) => !overBefore.includes(k))
    for (const bucket of newly) {
      api.dispatch(
        pushNotification({
          kind: 'budget_exceeded',
          title: 'Budget exceeded',
          body: `${bucket} spending has passed your monthly cap. Review on the dashboard.`,
        }),
      )
    }
  },
})

financeListener.startListening({
  actionCreator: updateGoal,
  effect: (action, api) => {
    const { id } = action.payload
    const beforeItems = api.getOriginalState().goals.items
    const afterItems = api.getState().goals.items
    const gBefore = beforeItems.find((g) => g.id === id)
    const gAfter = afterItems.find((g) => g.id === id)
    if (!gBefore || !gAfter || !gAfter.targetAmount) return
    const pctBefore = (gBefore.currentSaved / gBefore.targetAmount) * 100
    const pctAfter = (gAfter.currentSaved / gAfter.targetAmount) * 100
    if (pctBefore < 100 && pctAfter >= 100) {
      api.dispatch(
        pushNotification({
          kind: 'goal_reached',
          title: 'Goal reached',
          body: `You hit the target for “${gAfter.name}”.`,
        }),
      )
    }
  },
})

financeListener.startListening({
  actionCreator: addGoal,
  effect: (action, api) => {
    const g = action.payload
    if (g.targetAmount > 0 && g.currentSaved >= g.targetAmount) {
      api.dispatch(
        pushNotification({
          kind: 'goal_reached',
          title: 'Goal reached',
          body: `“${g.name}” is already at or above its target.`,
        }),
      )
    }
  },
})
