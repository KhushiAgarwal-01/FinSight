import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  sidebarOpen: false,
  darkMode: false,
}

export const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen
    },
    closeSidebar: (state) => {
      state.sidebarOpen = false
    },
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode
    },
    setDarkMode: (state, action) => {
      state.darkMode = Boolean(action.payload)
    },
  },
})

export const { toggleSidebar, closeSidebar, toggleDarkMode, setDarkMode } = uiSlice.actions
export default uiSlice.reducer
