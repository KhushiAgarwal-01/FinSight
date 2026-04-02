import { formatCurrencyFull } from '../../data/mockFinance'
import { ModalShell } from './ModalShell'

function formatDisplayDate(iso) {
  const d = new Date(iso + 'T12:00:00')
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric' })
}

export function TransactionViewModal({ open, transaction, onClose }) {
  if (!open || !transaction) return null

  const t = transaction
  return (
    <ModalShell
      open={open}
      onClose={onClose}
      wide
      title="Transaction details"
      description="Full record from your ledger."
    >
      <dl className="space-y-4">
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Description</dt>
          <dd className="mt-1 text-base font-medium text-slate-900 dark:text-slate-50">{t.description}</dd>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Date</dt>
            <dd className="mt-1 text-sm text-slate-800 dark:text-slate-200">{formatDisplayDate(t.date)}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Type</dt>
            <dd className="mt-1">
              <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold capitalize text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                {t.type}
              </span>
            </dd>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Category</dt>
            <dd className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-50">{t.category}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Amount</dt>
            <dd
              className={`mt-1 text-lg font-bold tabular-nums ${t.amount >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-slate-50'}`}
            >
              {t.amount >= 0 ? '+' : '−'}
              {formatCurrencyFull(Math.abs(t.amount)).replace(/^-/, '')}
            </dd>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 pt-2">
          {t.isPinned ? (
            <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-900 ring-1 ring-amber-200/80 dark:bg-amber-950 dark:text-amber-200 dark:ring-amber-800/60">
              📌 Pinned
            </span>
          ) : null}
          {t.isImportant ? (
            <span className="rounded-full bg-violet-50 px-2.5 py-1 text-xs font-semibold text-violet-900 ring-1 ring-violet-200/80 dark:bg-violet-950 dark:text-violet-200 dark:ring-violet-800/60">
              ⭐ Important
            </span>
          ) : null}
        </div>
        <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
          <p className="font-mono text-xs text-slate-400 dark:text-slate-500">ID · {t.id}</p>
        </div>
      </dl>
    </ModalShell>
  )
}
