import { motion } from 'framer-motion'
import { ModalShell } from '../transactions/ModalShell'

export function HelpPanel({ open, onClose }) {
  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="FinSight — quick guide"
      description="A personal finance workspace for tracking money with clarity."
      wide
    >
      <div className="space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        <p>
          <strong className="text-slate-900 dark:text-slate-100">What it is.</strong> FinSight combines a live transaction ledger, budget buckets
          (Food, Travel, Shopping, Bills), savings goals, and insights — with everything stored in your browser via localStorage.
        </p>
        <p>
          <strong className="text-slate-900 dark:text-slate-100">How to use it.</strong> Add and categorize transactions on{' '}
          <strong>Transactions</strong>. Review spending and budgets on <strong>Dashboard</strong>. Set targets under{' '}
          <strong>Insights → Financial goals</strong>. Use <strong>Admin</strong> in the header to edit data; <strong>Viewer</strong> is read-only
          for sharing demos.
        </p>
        <p>
          <strong className="text-slate-900 dark:text-slate-100">Tips.</strong> Pin important rows to keep them at the top, export CSV/JSON for
          backups, and watch the bell for budget and goal alerts.
        </p>
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.3 }}
          className="rounded-xl border border-sky-200/60 bg-sky-50/80 p-4 text-xs text-sky-900 dark:border-sky-900/50 dark:bg-sky-950/30 dark:text-sky-100"
        >
          Need more? This build is demo-ready — connect your bank or API when you are ready to go live.
        </motion.div>
      </div>
    </ModalShell>
  )
}
