import { useLocation } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { setRole, selectRole } from '../../features/user/userSlice'
import { toggleDarkMode, toggleSidebar } from '../../features/ui/uiSlice'
import { NotificationBell } from './NotificationBell'
import { UserAccountMenu } from './UserAccountMenu'

const titles = {
  '/': 'Dashboard',
  '/transactions': 'Transactions',
  '/insights': 'Insights',
}

function titleFromPath(pathname) {
  return titles[pathname] ?? 'Dashboard'
}

export function TopNavbar() {
  const dispatch = useAppDispatch()
  const role = useAppSelector(selectRole)
  const darkMode = useAppSelector((s) => s.ui.darkMode)
  const { pathname } = useLocation()
  const title = titleFromPath(pathname)

  return (
    <header className="sticky top-0 z-30 flex h-[3.75rem] shrink-0 items-center justify-between gap-3 border-b border-slate-200/70 bg-white/90 px-4 backdrop-blur-xl transition-colors duration-300 dark:border-slate-800/80 dark:bg-slate-950/85 sm:gap-4 sm:px-6 lg:h-[4.25rem]">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-slate-700 shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-700/80 lg:hidden"
          aria-label="Toggle menu"
          onClick={() => dispatch(toggleSidebar())}
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>
        <div className="min-w-0">
          <h1 className="truncate text-base font-semibold tracking-tight text-slate-900 dark:text-slate-50 sm:text-lg">{title}</h1>
          <p className="hidden text-xs text-slate-500 dark:text-slate-400 sm:block">Overview & activity</p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={() => dispatch(toggleDarkMode())}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-slate-600 shadow-sm transition-all hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-amber-200 dark:hover:bg-slate-700/80"
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {darkMode ? (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
              />
            </svg>
          ) : (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
              />
            </svg>
          )}
        </button>
        <label className="flex items-center gap-1.5 sm:gap-2">
          <span className="sr-only">Role</span>
          <span className="hidden text-[11px] font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500 sm:inline">Role</span>
          <select
            value={role}
            onChange={(e) => dispatch(setRole(e.target.value))}
            className="rounded-xl border border-slate-200/80 bg-white py-2 pl-3 pr-8 text-xs font-semibold text-slate-800 shadow-sm outline-none transition-colors hover:border-slate-300 focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-slate-500"
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
        </label>
        <NotificationBell />
        <UserAccountMenu />
      </div>
    </header>
  )
}
