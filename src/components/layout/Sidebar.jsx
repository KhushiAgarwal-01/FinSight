import { motion } from 'framer-motion'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { closeSidebar } from '../../features/ui/uiSlice'
import { useLgUp } from '../../hooks/useLgUp'
import { HelpPanel } from './HelpPanel'

const nav = [
  {
    to: '/',
    label: 'Dashboard',
    icon: (
      <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25a2.25 2.25 0 0 1-2.25 2.25H15.75a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25h-2.25a2.25 2.25 0 0 1-2.25-2.25v-2.25Z" />
      </svg>
    ),
  },
  {
    to: '/transactions',
    label: 'Transactions',
    icon: (
      <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
      </svg>
    ),
  },
  {
    to: '/insights',
    label: 'Insights',
    icon: (
      <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
      </svg>
    ),
  },
]

export function Sidebar() {
  const dispatch = useAppDispatch()
  const sidebarOpen = useAppSelector((s) => s.ui.sidebarOpen)
  const lg = useLgUp()
  const [helpOpen, setHelpOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    [
      'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200',
      isActive
        ? 'bg-sky-50 text-sky-800 shadow-[var(--shadow-card)] dark:bg-sky-950/50 dark:text-sky-200'
        : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/80 dark:hover:text-slate-100',
    ].join(' ')

  const drawerX = lg ? 0 : sidebarOpen ? 0 : '-100%'

  return (
    <>
      <button
        type="button"
        aria-label={sidebarOpen ? 'Close navigation' : 'Open navigation'}
        className={`fixed inset-0 z-40 bg-slate-900/35 backdrop-blur-[2px] transition-opacity duration-300 dark:bg-slate-950/50 lg:hidden ${
          sidebarOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={() => dispatch(closeSidebar())}
      />

      <motion.aside
        initial={false}
        animate={{ x: drawerX }}
        transition={{ type: 'spring', stiffness: 320, damping: 32 }}
        className={[
          'fixed inset-y-0 left-0 z-50 flex w-[min(18rem,88vw)] flex-col border-r border-slate-200/80 bg-white/95 shadow-[0_8px_30px_rgb(15_23_42_/_0.08)] backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-900/95 dark:shadow-slate-950/40',
          'lg:static lg:z-auto lg:w-64 lg:translate-x-0 lg:!transform-none lg:flex-shrink-0 lg:bg-white lg:shadow-none dark:lg:bg-slate-900',
        ].join(' ')}
        style={{ willChange: 'transform' }}
      >
        <div className="flex h-14 items-center gap-2 border-b border-slate-100 px-5 transition-colors dark:border-slate-800 lg:h-16">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-cyan-600 text-sm font-bold text-white shadow-md shadow-sky-500/25 dark:shadow-emerald-900/30">
            F
          </div>
          <div className="min-w-0 text-left">
            <p className="truncate text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100">FinSight</p>
            <p className="truncate text-xs text-slate-500 dark:text-slate-400">Finance</p>
          </div>
        </div>

        <nav className="flex flex-1 flex-col gap-1 p-4" aria-label="Main">
          {nav.map((item, index) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={index === 0}
              className={linkClass}
              onClick={() => dispatch(closeSidebar())}
            >
              {item.icon}
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-slate-100 p-4 dark:border-slate-800">
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 400, damping: 28 }}
            onClick={() => setHelpOpen(true)}
            className="w-full rounded-2xl border border-slate-200/80 bg-slate-50 p-4 text-left shadow-[var(--shadow-card)] transition-shadow duration-200 hover:border-sky-200/80 hover:shadow-[var(--shadow-card-hover)] dark:border-slate-700 dark:bg-slate-800/60 dark:hover:border-sky-800/60"
          >
            <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">Need help?</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Open a short guide: what FinSight is and how to use Dashboard, Transactions, and Goals.
            </p>
            <span className="mt-3 inline-flex items-center text-[11px] font-semibold text-sky-600 dark:text-sky-400">
              View guide
              <svg className="ml-1 h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5 15.75 12l-7.5 7.5" />
              </svg>
            </span>
          </motion.button>
        </div>
        <HelpPanel open={helpOpen} onClose={() => setHelpOpen(false)} />
      </motion.aside>
    </>
  )
}
