import { motion } from 'framer-motion'
import { ModalShell } from '../transactions/ModalShell'

export function HelpPanel({ open, onClose }) {
  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="FinSight — Quick Guide"
      description="Your personal finance workspace for tracking money with clarity"
      wide
    >
      <div className="max-h-[60vh] overflow-y-auto">
        <div className="space-y-6 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          <section>
            <h3 className="mb-3 text-base font-semibold text-slate-900 dark:text-slate-100">🚀 What is FinSight?</h3>
            <p>
              FinSight is a comprehensive personal finance workspace that combines live transaction tracking, budget management,
              savings goals, and financial insights — all stored securely in your browser using localStorage.
            </p>
          </section>

          <section>
            <h3 className="mb-3 text-base font-semibold text-slate-900 dark:text-slate-100">📊 How to Use It</h3>
            <div className="space-y-3">
              <div className="rounded-lg border border-slate-200/60 bg-slate-50/50 p-3 dark:border-slate-700/60 dark:bg-slate-800/30">
                <strong className="text-slate-900 dark:text-slate-100">Dashboard:</strong> Overview of your financial health with balance trends, spending categories, and budget tracking.
              </div>
              <div className="rounded-lg border border-slate-200/60 bg-slate-50/50 p-3 dark:border-slate-700/60 dark:bg-slate-800/30">
                <strong className="text-slate-900 dark:text-slate-100">Transactions:</strong> Add, edit, and categorize your income and expenses. Use filters and search to find specific transactions.
              </div>
              <div className="rounded-lg border border-slate-200/60 bg-slate-50/50 p-3 dark:border-slate-700/60 dark:bg-slate-800/30">
                <strong className="text-slate-900 dark:text-slate-100">Insights:</strong> View spending patterns, set savings goals, and track your financial progress.
              </div>
            </div>
          </section>

          <section>
            <h3 className="mb-3 text-base font-semibold text-slate-900 dark:text-slate-100">💡 Pro Tips</h3>
            <ul className="space-y-2 pl-4">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500"></span>
                <span>Pin important transactions to keep them at the top of your list</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500"></span>
                <span>Switch to <strong>Admin</strong> mode in the header to edit data; <strong>Viewer</strong> mode is read-only for sharing</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500"></span>
                <span>Export your data as CSV or JSON for backups and analysis</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500"></span>
                <span>Watch the notification bell for budget alerts and goal achievements</span>
              </li>
            </ul>
          </section>

          <section>
            <h3 className="mb-3 text-base font-semibold text-slate-900 dark:text-slate-100">🎯 Budget Categories</h3>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded border border-emerald-200/60 bg-emerald-50/50 p-2 text-emerald-800 dark:border-emerald-800/60 dark:bg-emerald-950/30 dark:text-emerald-200">
                <strong>Food:</strong> Restaurants, groceries, dining out
              </div>
              <div className="rounded border border-blue-200/60 bg-blue-50/50 p-2 text-blue-800 dark:border-blue-800/60 dark:bg-blue-950/30 dark:text-blue-200">
                <strong>Travel:</strong> Transportation, flights, hotels
              </div>
              <div className="rounded border border-purple-200/60 bg-purple-50/50 p-2 text-purple-800 dark:border-purple-800/60 dark:bg-purple-950/30 dark:text-purple-200">
                <strong>Shopping:</strong> Clothing, electronics, entertainment
              </div>
              <div className="rounded border border-orange-200/60 bg-orange-50/50 p-2 text-orange-800 dark:border-orange-800/60 dark:bg-orange-950/30 dark:text-orange-200">
                <strong>Bills:</strong> Housing, subscriptions, utilities
              </div>
            </div>
          </section>

          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.3 }}
            className="rounded-xl border border-sky-200/60 bg-sky-50/80 p-4 text-xs text-sky-900 dark:border-sky-900/50 dark:bg-sky-950/30 dark:text-sky-100"
          >
            <strong className="text-sky-800 dark:text-sky-200">Ready for more?</strong> This demo is production-ready.
            Connect your bank APIs or import CSV data when you're ready to go live with real financial data.
          </motion.div>
        </div>
      </div>
    </ModalShell>
  )
}
