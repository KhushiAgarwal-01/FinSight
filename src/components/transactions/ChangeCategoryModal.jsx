import { useState } from 'react'
import { ALL_CATEGORY_OPTIONS } from '../../data/mockTransactions'
import { ModalShell } from './ModalShell'

export function ChangeCategoryModal({ transaction, onClose, onSave }) {
  const [category, setCategory] = useState(transaction.category)

  return (
    <ModalShell
      open
      onClose={onClose}
      title="Change category"
      description="Pick a new category for this transaction."
      footer={
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              onSave(transaction.id, category)
              onClose()
            }}
            className="rounded-xl bg-gradient-to-r from-sky-600 to-cyan-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-sky-500/20 transition hover:from-sky-500 hover:to-cyan-500"
          >
            Save
          </button>
        </div>
      }
    >
      <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500" htmlFor="chg-cat">
        Category
      </label>
      <select
        id="chg-cat"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 shadow-sm outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
      >
        {ALL_CATEGORY_OPTIONS.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
    </ModalShell>
  )
}
