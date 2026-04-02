import { createSlice } from '@reduxjs/toolkit'

const MAX_ITEMS = 50

function nextId() {
  return `ntf-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

const initialState = {
  items: [],
}

export const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    pushNotification: {
      reducer(state, action) {
        state.items.unshift(action.payload)
        if (state.items.length > MAX_ITEMS) state.items.length = MAX_ITEMS
      },
      prepare({ kind, title, body, read = false }) {
        return {
          payload: {
            id: nextId(),
            kind,
            title,
            body: body ?? '',
            read,
            createdAt: new Date().toISOString(),
          },
        }
      },
    },
    markNotificationRead: (state, action) => {
      const row = state.items.find((n) => n.id === action.payload)
      if (row) row.read = true
    },
    markAllNotificationsRead: (state) => {
      for (const n of state.items) n.read = true
    },
    dismissNotification: (state, action) => {
      state.items = state.items.filter((n) => n.id !== action.payload)
    },
    clearNotifications: (state) => {
      state.items = []
    },
  },
})

export const { pushNotification, markNotificationRead, markAllNotificationsRead, dismissNotification, clearNotifications } =
  notificationsSlice.actions
export default notificationsSlice.reducer

export const selectNotifications = (state) => state.notifications.items
export const selectUnreadNotificationCount = (state) => state.notifications.items.filter((n) => !n.read).length
