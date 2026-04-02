import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useRef, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { logoutUser, selectDisplayName } from '../../features/user/userSlice'
import { useClickOutside } from '../../hooks/useClickOutside'
import { initialsFromName } from '../../utils/initials'
import { ModalShell } from '../transactions/ModalShell'

export function UserAccountMenu() {
  const dispatch = useAppDispatch()
  const displayName = useAppSelector(selectDisplayName)
  const initials = initialsFromName(displayName)

  const [menuOpen, setMenuOpen] = useState(false)
  const [sheet, setSheet] = useState(null)
  const rootRef = useRef(null)

  const closeMenu = useCallback(() => setMenuOpen(false), [])
  useClickOutside(rootRef, closeMenu, menuOpen)

  return (
    <>
      <div ref={rootRef} className="relative">
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200/90 bg-gradient-to-br from-sky-500 to-cyan-600 text-xs font-bold tracking-tight text-white shadow-md shadow-sky-500/20 ring-2 ring-white transition hover:brightness-105 dark:border-slate-700 dark:from-slate-600 dark:to-slate-800 dark:ring-slate-900"
          aria-expanded={menuOpen}
          aria-haspopup="menu"
          aria-label="Account menu"
        >
          {initials}
        </button>

        <AnimatePresence>
          {menuOpen ? (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 z-50 mt-2 w-52 origin-top-right rounded-2xl border border-slate-200/90 bg-white/95 p-1.5 shadow-xl shadow-slate-900/10 backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/95"
              role="menu"
            >
              <p className="truncate px-3 py-2 text-xs font-medium text-slate-500 dark:text-slate-400">Signed in as</p>
              <p className="truncate px-3 pb-2 text-sm font-semibold text-slate-900 dark:text-slate-50">{displayName}</p>
              <div className="my-1 h-px bg-slate-100 dark:bg-slate-800" />
              <button
                type="button"
                role="menuitem"
                className="flex w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800/80"
                onClick={() => {
                  setMenuOpen(false)
                  setSheet('profile')
                }}
              >
                {/* Profile
              </button>
              <button
                type="button"
                role="menuitem"
                className="flex w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800/80"
                onClick={() => {
                  setMenuOpen(false)
                  setSheet('settings')
                }}
              > */}
                {/* Settings
              </button>
              <button
                type="button"
                role="menuitem"
                className="flex w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium text-rose-600 transition hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
                onClick={() => {
                  dispatch(logoutUser())
                  setMenuOpen(false)
                }}
              > */}
                {/* Logout */}
              </button>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <ModalShell
        open={sheet === 'profile'}
        onClose={() => setSheet(null)}
        title="Profile"
        description="Your workspace identity (stored locally)."
      >
        <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Name</p>
            <p className="mt-1 font-semibold text-slate-900 dark:text-slate-100">{displayName}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Avatar</p>
            <div className="mt-2 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-cyan-600 text-lg font-bold text-white shadow-md">
              {initials}
            </div>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Connect an email provider in a production build to enable sign-in.</p>
        </div>
      </ModalShell>

      <ModalShell open={sheet === 'settings'} onClose={() => setSheet(null)} title="Settings" description="Preferences for this device.">
        <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
          <li className="flex gap-3 rounded-xl border border-slate-100 bg-slate-50/80 px-3 py-3 dark:border-slate-800 dark:bg-slate-800/40">
            <span className="text-lg" aria-hidden>
              🌓
            </span>
            <span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">Theme</span>
              <span className="mt-0.5 block text-xs text-slate-500 dark:text-slate-400">Use the sun/moon control in the header for light or dark mode.</span>
            </span>
          </li>
          <li className="flex gap-3 rounded-xl border border-slate-100 bg-slate-50/80 px-3 py-3 dark:border-slate-800 dark:bg-slate-800/40">
            <span className="text-lg" aria-hidden>
              💾
            </span>
            <span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">Data</span>
              <span className="mt-0.5 block text-xs text-slate-500 dark:text-slate-400">Transactions, budgets, goals, and alerts are saved in localStorage on this browser.</span>
            </span>
          </li>
        </ul>
      </ModalShell>
    </>
  )
}
