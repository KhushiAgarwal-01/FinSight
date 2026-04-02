import { useState } from 'react'
import { ALL_CATEGORY_OPTIONS } from '../../data/mockTransactions'
import { ModalShell } from './ModalShell'

const emptyErrors = { amount: '', category: '', type: '', date: '', description: '' }

function validate({ amount, category, type, date, description }) {
  const errors = { ...emptyErrors }
  const n = Number(amount)
  if (!amount || Number.isNaN(n) || n <= 0) errors.amount = 'Enter a positive amount.'
  if (!category) errors.category = 'Pick a category.'
  if (type !== 'income' && type !== 'expense') errors.type = 'Pick income or expense.'
  if (!date) errors.date = 'Pick a date.'
  if (!description || description.trim().length < 3) errors.description = 'Description must be at least 3 characters.'
  return errors
}

function defaultsFor(mode, initial) {
  if (mode === 'edit' && initial) {
    return {
      amount: String(Math.abs(initial.amount)),
      category: initial.category,
      type: initial.type,
      date: initial.date,
      description: initial.description,
    }
  }
  return {
    amount: '',
    category: ALL_CATEGORY_OPTIONS[0],
    type: 'expense',
    date: new Date().toISOString().slice(0, 10),
    description: '',
  }
}

export function TransactionFormModal({ open, mode, initial, onClose, onSave }) {
  const d = defaultsFor(mode, initial)
  const [amount, setAmount] = useState(d.amount)
  const [category, setCategory] = useState(d.category)
  const [type, setType] = useState(d.type)
  const [date, setDate] = useState(d.date)
  const [description, setDescription] = useState(d.description)
  const [errors, setErrors] = useState(emptyErrors)
  const [touched, setTouched] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setTouched(true)
    const next = validate({ amount, category, type, date, description })
    setErrors(next)
    if (Object.values(next).some(Boolean)) return
    onSave({ amount: Number(amount), category, type, date, description: description.trim() })
    onClose()
  }

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      wide
      title={mode === 'edit' ? 'Edit transaction' : 'Add transaction'}
      description={mode === 'edit' ? 'Update fields below.' : 'Log a new income or expense.'}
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
            type="submit"
            form="txn-form"
            className="rounded-xl bg-gradient-to-r from-sky-600 to-cyan-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-sky-500/25 transition hover:from-sky-500 hover:to-cyan-500"
          >
            {mode === 'edit' ? 'Save changes' : 'Add transaction'}
          </button>
        </div>
      }
    >
      <form id="txn-form" className="space-y-4" onSubmit={handleSubmit} noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500" htmlFor="txn-amount">
              Amount
            </label>
            <input
              id="txn-amount"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
              placeholder="0.00"
            />
            {touched && errors.amount ? <p className="mt-1 text-xs text-rose-600">{errors.amount}</p> : null}
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500" htmlFor="txn-type">
              Type
            </label>
            <select
              id="txn-type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 shadow-sm outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
            {touched && errors.type ? <p className="mt-1 text-xs text-rose-600">{errors.type}</p> : null}
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500" htmlFor="txn-date">
              Date
            </label>
            <input
              id="txn-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
            />
            {touched && errors.date ? <p className="mt-1 text-xs text-rose-600">{errors.date}</p> : null}
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500" htmlFor="txn-category">
              Category
            </label>
            <select
              id="txn-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 shadow-sm outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
            >
              {ALL_CATEGORY_OPTIONS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            {touched && errors.category ? <p className="mt-1 text-xs text-rose-600">{errors.category}</p> : null}
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500" htmlFor="txn-desc">
              Description
            </label>
            <textarea
              id="txn-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1.5 w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
              placeholder="What was this for?"
            />
            {touched && errors.description ? <p className="mt-1 text-xs text-rose-600">{errors.description}</p> : null}
          </div>
        </div>
      </form>
    </ModalShell>
  )
}
