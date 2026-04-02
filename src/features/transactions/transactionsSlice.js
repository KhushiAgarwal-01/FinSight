import { createSlice } from '@reduxjs/toolkit'
import { mockTransactions } from '../../data/mockTransactions'

function nextId() {
  return `tx-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

function normalizeRow(t) {
  return {
    ...t,
    isImportant: t.isImportant ?? false,
    isPinned: t.isPinned ?? false,
  }
}

const initialState = {
  items: mockTransactions.map(normalizeRow),
}

export const transactionsSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {
    addTransaction: {
      reducer(state, action) {
        state.items.unshift(action.payload)
      },
      prepare({ date, description, category, type, amount }) {
        const abs = Math.abs(Number(amount))
        const signed = type === 'income' ? abs : -abs
        return {
          payload: {
            id: nextId(),
            date,
            description: description.trim(),
            category,
            type,
            amount: signed,
            isImportant: false,
            isPinned: false,
          },
        }
      },
    },
    updateTransaction: (state, action) => {
      const { id, date, description, category, type, amount } = action.payload
      const row = state.items.find((t) => t.id === id)
      if (!row) return
      const abs = Math.abs(Number(amount))
      row.date = date
      row.description = description.trim()
      row.category = category
      row.type = type
      row.amount = type === 'income' ? abs : -abs
    },
    deleteTransaction: (state, action) => {
      state.items = state.items.filter((t) => t.id !== action.payload)
    },
    duplicateTransaction: (state, action) => {
      const original = state.items.find((t) => t.id === action.payload)
      if (!original) return
      state.items.unshift({
        ...original,
        id: nextId(),
        description: `${original.description} (copy)`,
        isImportant: false,
        isPinned: false,
      })
    },
    changeTransactionCategory: (state, action) => {
      const { id, category } = action.payload
      const row = state.items.find((t) => t.id === id)
      if (row) row.category = category
    },
    toggleTransactionImportant: (state, action) => {
      const row = state.items.find((t) => t.id === action.payload)
      if (row) row.isImportant = !row.isImportant
    },
    toggleTransactionPin: (state, action) => {
      const row = state.items.find((t) => t.id === action.payload)
      if (row) row.isPinned = !row.isPinned
    },
  },
})

export const {
  addTransaction,
  updateTransaction,
  deleteTransaction,
  duplicateTransaction,
  changeTransactionCategory,
  toggleTransactionImportant,
  toggleTransactionPin,
} = transactionsSlice.actions

export default transactionsSlice.reducer

export const selectAllTransactions = (state) => state.transactions.items
