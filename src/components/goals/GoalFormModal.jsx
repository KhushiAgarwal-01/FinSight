import { useState } from 'react'
import { ModalShell } from '../transactions/ModalShell'

function initFields(mode, initial) {
  if (mode === 'edit' && initial) {
    return {
      name: initial.name ?? '',
      targetAmount: String(initial.targetAmount ?? ''),
      currentSaved: String(initial.currentSaved ?? ''),
    }
  }
  return { name: '', targetAmount: '', currentSaved: '0' }
}

export function GoalFormModal({ open, mode, initial, onClose, onSave }) {
  const init = initFields(mode, initial)
  const [name, setName] = useState(init.name)
  const [targetAmount, setTargetAmount] = useState(init.targetAmount)
  const [currentSaved, setCurrentSaved] = useState(init.currentSaved)

  function submit(e) {
    e.preventDefault()
    const target = Number(targetAmount)
    const current = Number(currentSaved)
    if (!name.trim() || !(target > 0)) return
    onSave({
      name: name.trim(),
      targetAmount: target,
      currentSaved: Number.isFinite(current) ? Math.max(0, current) : 0,
    })
    onClose()
  }

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title={mode === 'edit' ? 'Edit goal' : 'Add goal'}
      description="Set a target and how much you have saved so far."
      wide
      footer={
        <div className="flex flex-wrap justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700/80"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="goal-form"
            className="rounded-xl bg-gradient-to-r from-sky-600 to-cyan-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition hover:from-sky-500 hover:to-cyan-500"
          >
            {mode === 'edit' ? 'Save changes' : 'Add goal'}
          </button>
        </div>
      }
    >
      <form id="goal-form" className="space-y-4" onSubmit={submit}>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400" htmlFor="goal-name">
            Name
          </label>
          <input
            id="goal-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
            placeholder="e.g. Emergency fund"
            required
          />
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400" htmlFor="goal-target">
            Target amount (USD)
          </label>
          <input
            id="goal-target"
            type="number"
            min={0.01}
            step={0.01}
            value={targetAmount}
            onChange={(e) => setTargetAmount(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
            placeholder="5000"
            required
          />
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400" htmlFor="goal-current">
            Current saved (USD)
          </label>
          <input
            id="goal-current"
            type="number"
            min={0}
            step={0.01}
            value={currentSaved}
            onChange={(e) => setCurrentSaved(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
            placeholder="0"
          />
        </div>
      </form>
    </ModalShell>
  )
}
