import { useCallback, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import {
  dismissNotification,
  markAllNotificationsRead,
  markNotificationRead,
  selectNotifications,
  selectUnreadNotificationCount,
} from '../../features/notifications/notificationsSlice'
import { useClickOutside } from '../../hooks/useClickOutside'

function kindAccent(kind) {
  if (kind === 'budget_exceeded') return 'text-rose-600 dark:text-rose-400'
  if (kind === 'goal_reached') return 'text-emerald-600 dark:text-emerald-400'
  return 'text-sky-600 dark:text-sky-400'
}

function formatTime(iso) {
  try {
    const d = new Date(iso)
    return d.toLocaleString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
  } catch {
    return ''
  }
}

export function NotificationBell() {
  const dispatch = useAppDispatch()
  const items = useAppSelector(selectNotifications)
  const unread = useAppSelector(selectUnreadNotificationCount)
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)

  const closePanel = useCallback(() => setOpen(false), [])
  useClickOutside(rootRef, closePanel, open)

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="relative flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/90 bg-white text-slate-600 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-slate-700/80"
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={`Notifications${unread ? `, ${unread} unread` : ''}`}
      >
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
          />
        </svg>
        {unread > 0 ? (
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900" />
        ) : null}
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 z-50 mt-2 w-[min(calc(100vw-2rem),22rem)] origin-top-right rounded-2xl border border-slate-200/90 bg-white/95 p-2 shadow-xl shadow-slate-900/10 backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/95 dark:shadow-slate-950/40"
            role="dialog"
            aria-label="Notifications"
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-2 pb-2 dark:border-slate-800">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Alerts</p>
              {items.length > 0 ? (
                <button
                  type="button"
                  className="text-xs font-semibold text-sky-600 dark:text-sky-400"
                  onClick={() => dispatch(markAllNotificationsRead())}
                >
                  Mark all read
                </button>
              ) : null}
            </div>
            <ul className="max-h-[min(60vh,320px)] overflow-y-auto py-1">
              {items.length === 0 ? (
                <li className="px-3 py-8 text-center text-sm text-slate-500 dark:text-slate-400">You are all caught up.</li>
              ) : (
                items.map((n) => (
                  <li key={n.id} className="border-b border-slate-50 last:border-0 dark:border-slate-800/80">
                    <button
                      type="button"
                      className="flex w-full gap-3 rounded-xl px-2 py-2.5 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800/80"
                      onClick={() => dispatch(markNotificationRead(n.id))}
                    >
                      <span className={`mt-0.5 h-2 w-2 shrink-0 rounded-full ${n.read ? 'bg-slate-300 dark:bg-slate-600' : 'bg-sky-500'}`} />
                      <span className="min-w-0 flex-1">
                        <span className={`text-xs font-semibold ${kindAccent(n.kind)}`}>{n.title}</span>
                        <span className="mt-0.5 block text-xs text-slate-600 dark:text-slate-300">{n.body}</span>
                        <span className="mt-1 block text-[10px] text-slate-400">{formatTime(n.createdAt)}</span>
                      </span>
                      <button
                        type="button"
                        className="shrink-0 rounded-lg px-2 py-1 text-[10px] font-semibold text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-700 dark:hover:text-slate-200"
                        onClick={(e) => {
                          e.stopPropagation()
                          dispatch(dismissNotification(n.id))
                        }}
                      >
                        Dismiss
                      </button>
                    </button>
                  </li>
                ))
              )}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
