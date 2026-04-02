import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { addGoal, deleteGoal, goalProgressPct, selectGoals, updateGoal } from '../../features/goals/goalsSlice'
import { selectIsAdmin } from '../../features/user/userSlice'
import { formatCurrencyFull } from '../../data/mockFinance'
import { ConfirmModal } from '../transactions/ConfirmModal'
import { GoalFormModal } from './GoalFormModal'

const cardMotion = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  whileHover: { y: -3, transition: { type: 'spring', stiffness: 420, damping: 30 } },
}

export function GoalsSection() {
  const dispatch = useAppDispatch()
  const goals = useAppSelector(selectGoals)
  const isAdmin = useAppSelector(selectIsAdmin)

  const [formOpen, setFormOpen] = useState(false)
  const [formMode, setFormMode] = useState('add')
  const [editing, setEditing] = useState(null)
  const [deleteId, setDeleteId] = useState(null)

  const sortedGoals = useMemo(() => [...goals].sort((a, b) => a.name.localeCompare(b.name)), [goals])

  const deleteTarget = deleteId ? goals.find((g) => g.id === deleteId) : null

  function openAdd() {
    setFormMode('add')
    setEditing(null)
    setFormOpen(true)
  }

  function openEdit(g) {
    setFormMode('edit')
    setEditing(g)
    setFormOpen(true)
  }

  function handleSave(data) {
    if (formMode === 'edit' && editing) {
      dispatch(updateGoal({ id: editing.id, ...data }))
    } else {
      dispatch(addGoal(data))
    }
  }

  return (
    <section className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[var(--shadow-card)] dark:border-slate-800 dark:bg-slate-900/85 sm:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-50">Financial goals</h2>
          <p className="mt-1 max-w-xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
            Track savings targets. Progress updates from your saved amounts; reach 100% to celebrate the milestone.
          </p>
        </div>
        {isAdmin ? (
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-500/15 transition hover:from-emerald-500 hover:to-teal-500"
          >
            <span className="text-lg leading-none" aria-hidden>
              +
            </span>
            Add goal
          </button>
        ) : (
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Admin can add or edit goals.</p>
        )}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {sortedGoals.length === 0 ? (
          <div className="col-span-full rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 px-6 py-14 text-center dark:border-slate-700 dark:bg-slate-800/30">
            <p className="text-sm font-medium text-slate-800 dark:text-slate-200">No goals yet</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {isAdmin ? 'Create a goal to track savings progress.' : 'Switch to Admin to add goals.'}
            </p>
          </div>
        ) : (
          sortedGoals.map((g, i) => {
            const pct = goalProgressPct(g)
            const complete = pct >= 100
            return (
              <motion.article
                key={g.id}
                {...cardMotion}
                transition={{ delay: i * 0.04, duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col rounded-2xl border border-slate-100/90 bg-gradient-to-b from-white to-slate-50/80 p-5 shadow-sm transition-shadow hover:shadow-md dark:border-slate-800 dark:from-slate-900 dark:to-slate-950/80"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="truncate text-base font-semibold text-slate-900 dark:text-slate-100">{g.name}</h3>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      Saved{' '}
                      <span className="font-semibold text-slate-800 dark:text-slate-200">{formatCurrencyFull(g.currentSaved)}</span>
                      <span className="text-slate-400"> · </span>
                      Target {formatCurrencyFull(g.targetAmount)}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold tabular-nums ${
                      complete
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                        : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {pct}%
                  </span>
                </div>

                <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
                  <motion.div
                    className={`h-full rounded-full ${complete ? 'bg-gradient-to-r from-emerald-500 to-teal-500' : 'bg-gradient-to-r from-sky-500 to-cyan-500'}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(100, pct)}%` }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>

                {isAdmin ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => openEdit(g)}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700/80"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteId(g.id)}
                      className="rounded-lg border border-rose-200/80 bg-rose-50/80 px-3 py-1.5 text-xs font-semibold text-rose-800 transition hover:bg-rose-100 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-200"
                    >
                      Delete
                    </button>
                  </div>
                ) : null}
              </motion.article>
            )
          })
        )}
      </div>

      <GoalFormModal
        key={`${editing?.id ?? 'add'}-${formOpen}`}
        open={formOpen}
        mode={formMode}
        initial={editing}
        onClose={() => {
          setFormOpen(false)
          setEditing(null)
        }}
        onSave={handleSave}
      />

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete goal?"
        message={deleteTarget ? `Remove “${deleteTarget.name}” from your goals.` : ''}
        confirmLabel="Delete"
        danger
        onClose={() => setDeleteId(null)}
        onConfirm={() => {
          if (deleteTarget) dispatch(deleteGoal(deleteTarget.id))
          setDeleteId(null)
        }}
      />
    </section>
  )
}
