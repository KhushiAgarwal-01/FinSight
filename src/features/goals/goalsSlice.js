import { createSlice } from '@reduxjs/toolkit'

function nextId() {
  return `goal-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

const initialState = {
  items: [],
}

export const goalsSlice = createSlice({
  name: 'goals',
  initialState,
  reducers: {
    addGoal: {
      reducer(state, action) {
        state.items.push(action.payload)
      },
      prepare({ name, targetAmount, currentSaved = 0 }) {
        const target = Math.max(0, Number(targetAmount) || 0)
        const current = Math.max(0, Math.min(Number(currentSaved) || 0, target || Number.POSITIVE_INFINITY))
        return {
          payload: {
            id: nextId(),
            name: String(name ?? '').trim() || 'Untitled goal',
            targetAmount: target,
            currentSaved: target > 0 ? Math.min(current, target) : current,
          },
        }
      },
    },
    updateGoal: (state, action) => {
      const { id, name, targetAmount, currentSaved } = action.payload
      const row = state.items.find((g) => g.id === id)
      if (!row) return
      if (name !== undefined && typeof name === 'string') row.name = name.trim() || row.name
      if (targetAmount !== undefined && typeof targetAmount === 'number' && targetAmount >= 0) {
        row.targetAmount = targetAmount
        if (targetAmount > 0) row.currentSaved = Math.min(row.currentSaved, targetAmount)
      }
      if (currentSaved !== undefined && typeof currentSaved === 'number' && currentSaved >= 0) {
        const cap = row.targetAmount > 0 ? row.targetAmount : Number.POSITIVE_INFINITY
        row.currentSaved = Math.min(currentSaved, cap)
      }
    },
    deleteGoal: (state, action) => {
      state.items = state.items.filter((g) => g.id !== action.payload)
    },
  },
})

export const { addGoal, updateGoal, deleteGoal } = goalsSlice.actions
export default goalsSlice.reducer

export const selectGoals = (state) => state.goals.items

export function goalProgressPct(goal) {
  if (!goal.targetAmount || goal.targetAmount <= 0) return 0
  return Math.min(100, Math.round((goal.currentSaved / goal.targetAmount) * 1000) / 10)
}
