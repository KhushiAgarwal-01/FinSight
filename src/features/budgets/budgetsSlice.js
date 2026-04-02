import { createSlice } from '@reduxjs/toolkit'
import { DEFAULT_BUDGET_CAPS } from '../../utils/budgets'

const initialState = {
  caps: { ...DEFAULT_BUDGET_CAPS },
}

export const budgetsSlice = createSlice({
  name: 'budgets',
  initialState,
  reducers: {
    setBudgetCap: (state, action) => {
      const { key, value } = action.payload
      if (key in state.caps && typeof value === 'number' && value >= 0) {
        state.caps[key] = value
      }
    },
    setBudgetCaps: (state, action) => {
      const next = action.payload
      if (next && typeof next === 'object') {
        for (const k of Object.keys(state.caps)) {
          if (typeof next[k] === 'number' && next[k] >= 0) state.caps[k] = next[k]
        }
      }
    },
  },
})

export const { setBudgetCap, setBudgetCaps } = budgetsSlice.actions
export default budgetsSlice.reducer

export const selectBudgetCaps = (state) => state.budgets.caps
