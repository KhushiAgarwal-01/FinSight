import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  role: 'viewer',
  displayName: 'Khushi Agarwal',
}

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setRole: (state, action) => {
      const r = action.payload
      if (r === 'viewer' || r === 'admin') state.role = r
    },
    setDisplayName: (state, action) => {
      const n = String(action.payload ?? '').trim()
      if (n) state.displayName = n
    },
    logoutUser: (state) => {
      state.role = 'viewer'
    },
  },
})

export const { setRole, setDisplayName, logoutUser } = userSlice.actions
export default userSlice.reducer

export const selectRole = (state) => state.user.role
export const selectIsAdmin = (state) => state.user.role === 'admin'
export const selectDisplayName = (state) => state.user.displayName
