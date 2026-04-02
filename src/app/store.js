import { configureStore } from '@reduxjs/toolkit'
import budgetsReducer from '../features/budgets/budgetsSlice'
import goalsReducer from '../features/goals/goalsSlice'
import notificationsReducer from '../features/notifications/notificationsSlice'
import transactionsReducer from '../features/transactions/transactionsSlice'
import uiReducer from '../features/ui/uiSlice'
import userReducer from '../features/user/userSlice'
import { financeListener } from './financeListener'
import { loadPersistedState, savePersistedState, applyDarkClass } from './persistence'
import { mockTransactions } from '../data/mockTransactions'
import { DEFAULT_BUDGET_CAPS } from '../utils/budgets'

function normalizeTransactionRow(t) {
  return {
    ...t,
    isImportant: t.isImportant ?? false,
    isPinned: t.isPinned ?? false,
  }
}

function normalizeNotification(n) {
  if (!n || typeof n !== 'object') return null
  return {
    id: String(n.id ?? ''),
    kind: n.kind ?? 'transaction_added',
    title: String(n.title ?? ''),
    body: String(n.body ?? ''),
    read: Boolean(n.read),
    createdAt: String(n.createdAt ?? new Date().toISOString()),
  }
}

function buildPreloadedState() {
  const persisted = loadPersistedState()
  if (!persisted) return undefined

  const items = Array.isArray(persisted.transactions?.items)
    ? persisted.transactions.items.map(normalizeTransactionRow)
    : mockTransactions.map(normalizeTransactionRow)

  const notifRaw = Array.isArray(persisted.notifications?.items) ? persisted.notifications.items : []
  const notifications = {
    items: notifRaw.map(normalizeNotification).filter(Boolean),
  }

  const goalsRaw = Array.isArray(persisted.goals?.items) ? persisted.goals.items : []
  const goals = {
    items: goalsRaw
      .filter((g) => g && typeof g === 'object' && g.id)
      .map((g) => ({
        id: String(g.id),
        name: String(g.name ?? 'Goal'),
        targetAmount: Math.max(0, Number(g.targetAmount) || 0),
        currentSaved: Math.max(0, Number(g.currentSaved) || 0),
      })),
  }

  return {
    transactions: { items },
    user: {
      role: persisted.user?.role === 'admin' || persisted.user?.role === 'viewer' ? persisted.user.role : 'viewer',
      displayName:
        typeof persisted.user?.displayName === 'string' && persisted.user.displayName.trim()
          ? persisted.user.displayName.trim()
          : 'Khushi Agarwal',
    },
    budgets: {
      caps: {
        ...DEFAULT_BUDGET_CAPS,
        ...(typeof persisted.budgets?.caps === 'object' ? persisted.budgets.caps : {}),
      },
    },
    goals,
    notifications,
    ui: {
      sidebarOpen: false,
      darkMode: Boolean(persisted.ui?.darkMode),
    },
  }
}

const preloadedState = buildPreloadedState()

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    user: userReducer,
    transactions: transactionsReducer,
    budgets: budgetsReducer,
    goals: goalsReducer,
    notifications: notificationsReducer,
  },
  preloadedState,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().prepend(financeListener.middleware),
})

if (preloadedState?.ui) {
  applyDarkClass(preloadedState.ui.darkMode)
}

let saveTimer
let prevDark = store.getState().ui.darkMode
store.subscribe(() => {
  const s = store.getState()
  if (s.ui.darkMode !== prevDark) {
    prevDark = s.ui.darkMode
    applyDarkClass(s.ui.darkMode)
  }
  clearTimeout(saveTimer)
  saveTimer = setTimeout(() => {
    savePersistedState({
      transactions: s.transactions,
      user: { role: s.user.role, displayName: s.user.displayName },
      budgets: s.budgets,
      goals: s.goals,
      notifications: s.notifications,
      ui: { darkMode: s.ui.darkMode },
    })
  }, 280)
})
