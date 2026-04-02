import { useEffect, useMemo, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { ChangeCategoryModal } from '../components/transactions/ChangeCategoryModal'
import { ConfirmModal } from '../components/transactions/ConfirmModal'
import { TransactionFormModal } from '../components/transactions/TransactionFormModal'
import { TransactionRowActions } from '../components/transactions/TransactionRowActions'
import { TransactionViewModal } from '../components/transactions/TransactionViewModal'
import { formatCurrencyFull } from '../data/mockFinance'
import { ALL_CATEGORY_OPTIONS } from '../data/mockTransactions'
import {
  addTransaction,
  changeTransactionCategory,
  deleteTransaction,
  duplicateTransaction,
  selectAllTransactions,
  toggleTransactionImportant,
  toggleTransactionPin,
  updateTransaction,
} from '../features/transactions/transactionsSlice'
import { selectIsAdmin } from '../features/user/userSlice'
import { downloadBlob, transactionsToCsv, transactionsToJson } from '../utils/exportTransactions'

function GlassTransactionsCard({ card }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-slate-100/80 bg-white p-5 shadow-[var(--shadow-card)] transition-all duration-300 hover:shadow-[var(--shadow-card-hover)] dark:border-slate-800 dark:bg-slate-900/80 ${
        isHovered ? 'glass-transactions-hover' : ''
      }`}
      style={{
        '--x': `${mousePosition.x}px`,
        '--y': `${mousePosition.y}px`,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Strong glass glow effect with contrasting colors */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at var(--x) var(--y), 
            rgba(255, 255, 255, 0.3) 0%, 
            rgba(255, 255, 255, 0.18) 15%, 
            rgba(255, 255, 255, 0.08) 30%, 
            rgba(59, 130, 246, 0.12) 50%, 
            rgba(236, 72, 153, 0.06) 70%, 
            transparent 85%)`,
        }}
        aria-hidden
      />
      {/* Additional contrasting glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at var(--x) var(--y), 
            rgba(34, 197, 94, 0.1) 0%, 
            rgba(168, 85, 247, 0.08) 25%, 
            rgba(251, 146, 60, 0.05) 50%, 
            transparent 75%)`,
        }}
        aria-hidden
      />
      <div className="relative">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">{card.label}</p>
        <p className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">{card.value}</p>
      </div>
    </div>
  )
}

const PAGE_SIZE = 8

const CATEGORY_BADGE = {
  Income: 'border border-emerald-200/80 bg-emerald-50 text-emerald-800',
  Housing: 'border border-sky-200/80 bg-sky-50 text-sky-800',
  'Food & dining': 'border border-amber-200/80 bg-amber-50 text-amber-900',
  Transport: 'border border-violet-200/80 bg-violet-50 text-violet-800',
  Subscriptions: 'border border-cyan-200/80 bg-cyan-50 text-cyan-900',
  Shopping: 'border border-pink-200/80 bg-pink-50 text-pink-900',
  Healthcare: 'border border-red-200/80 bg-red-50 text-red-800',
  Other: 'border border-slate-200/80 bg-slate-100 text-slate-700',
}

function categoryBadgeClass(category) {
  return CATEGORY_BADGE[category] ?? 'border border-slate-200/80 bg-slate-50 text-slate-700'
}

function typeBadge(type) {
  return type === 'income'
    ? 'bg-emerald-100/90 text-emerald-800 ring-1 ring-emerald-200/60'
    : 'bg-rose-100/90 text-rose-800 ring-1 ring-rose-200/60'
}

function formatDisplayDate(iso) {
  const d = new Date(iso + 'T12:00:00')
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function TableSkeleton() {
  return (
    <div className="animate-pulse space-y-0 divide-y divide-slate-100 dark:divide-slate-800" aria-hidden>
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 px-5 py-4 lg:pl-6">
          <div className="h-4 w-20 shrink-0 rounded bg-slate-200 dark:bg-slate-700" />
          <div className="h-4 min-w-0 flex-1 rounded bg-slate-200 dark:bg-slate-700" />
          <div className="h-6 w-24 shrink-0 rounded-full bg-slate-200 dark:bg-slate-700" />
          <div className="h-4 w-16 shrink-0 rounded bg-slate-200 dark:bg-slate-700" />
          <div className="h-6 w-14 shrink-0 rounded-full bg-slate-200 dark:bg-slate-700" />
        </div>
      ))}
    </div>
  )
}

function SortGlyph({ active, dir }) {
  if (!active) {
    return (
      <span className="text-slate-300" aria-hidden>
        ↕
      </span>
    )
  }
  return (
    <span className="text-sky-600" aria-hidden>
      {dir === 'asc' ? '↑' : '↓'}
    </span>
  )
}

function DescriptionCell({ t }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
      <span className="line-clamp-2 min-w-0 flex-1 font-medium text-slate-900 dark:text-slate-100">{t.description}</span>
      {t.isPinned ? (
        <span className="shrink-0 text-xs" title="Pinned">
          📌
        </span>
      ) : null}
      {t.isImportant ? (
        <span className="shrink-0 text-xs" title="Important">
          ⭐
        </span>
      ) : null}
    </div>
  )
}

export function Transactions() {
  const dispatch = useAppDispatch()
  const isAdmin = useAppSelector(selectIsAdmin)
  const items = useAppSelector(selectAllTransactions)

  const [showSkeleton, setShowSkeleton] = useState(true)
  useEffect(() => {
    const t = window.setTimeout(() => setShowSkeleton(false), 320)
    return () => window.clearTimeout(t)
  }, [])

  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [sortField, setSortField] = useState('date')
  const [sortDir, setSortDir] = useState('desc')
  const [page, setPage] = useState(1)

  const [viewId, setViewId] = useState(null)
  const [editingId, setEditingId] = useState(null)
  const [addOpen, setAddOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [changeCatTxn, setChangeCatTxn] = useState(null)

  const txActions = {
    onView: (tx) => setViewId(tx.id),
    onEdit: (tx) => {
      setAddOpen(false)
      setEditingId(tx.id)
    },
    onDelete: (tx) => setDeleteTarget(tx),
    onDuplicate: (tx) => dispatch(duplicateTransaction(tx.id)),
    onChangeCategory: (tx) => setChangeCatTxn(tx),
    onToggleImportant: (tx) => dispatch(toggleTransactionImportant(tx.id)),
    onTogglePin: (tx) => dispatch(toggleTransactionPin(tx.id)),
  }

  const categories = useMemo(() => {
    const s = new Set([...ALL_CATEGORY_OPTIONS, ...items.map((t) => t.category)])
    return [...s].sort()
  }, [items])

  const stats = useMemo(() => {
    let inflow = 0
    let outflow = 0
    for (const t of items) {
      if (t.type === 'income') inflow += t.amount
      else outflow += Math.abs(t.amount)
    }
    return { net: inflow - outflow, in: inflow, out: outflow }
  }, [items])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return items.filter((t) => {
      if (categoryFilter !== 'all' && t.category !== categoryFilter) return false
      if (typeFilter !== 'all' && t.type !== typeFilter) return false
      if (!q) return true
      return (
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.date.includes(q) ||
        t.id.toLowerCase().includes(q)
      )
    })
  }, [items, search, categoryFilter, typeFilter])

  const sorted = useMemo(() => {
    const copy = [...filtered]
    copy.sort((a, b) => {
      if (Boolean(a.isPinned) !== Boolean(b.isPinned)) return a.isPinned ? -1 : 1
      if (sortField === 'date') {
        const cmp = a.date.localeCompare(b.date)
        return sortDir === 'asc' ? cmp : -cmp
      }
      const cmp = a.amount - b.amount
      return sortDir === 'asc' ? cmp : -cmp
    })
    return copy
  }, [filtered, sortField, sortDir])

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE))
  const currentPage = Math.min(Math.max(1, page), totalPages)
  const pageRows = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE
    return sorted.slice(start, start + PAGE_SIZE)
  }, [sorted, currentPage])

  const viewing = viewId ? items.find((t) => t.id === viewId) : null
  const editing = editingId ? items.find((t) => t.id === editingId) : null

  function toggleSort(field) {
    if (sortField === field) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortField(field)
      setSortDir('desc')
    }
  }

  function closeFormModal() {
    setAddOpen(false)
    setEditingId(null)
  }

  function handleFormSave(data) {
    if (editingId) dispatch(updateTransaction({ id: editingId, ...data }))
    else dispatch(addTransaction(data))
  }

  const formOpen = addOpen || Boolean(editing)

  function handleExportCsv() {
    downloadBlob(`transactions-${new Date().toISOString().slice(0, 10)}.csv`, transactionsToCsv(items), 'text/csv;charset=utf-8')
  }

  function handleExportJson() {
    downloadBlob(`transactions-${new Date().toISOString().slice(0, 10)}.json`, transactionsToJson(items), 'application/json;charset=utf-8')
  }

  return (
    <div className="space-y-6">
      {!isAdmin ? (
        <div className="rounded-2xl border border-slate-200/90 bg-slate-50/80 px-4 py-3 text-sm text-slate-600 shadow-sm transition-colors dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-300">
          <span className="font-semibold text-slate-800 dark:text-slate-100">Viewer mode</span> — you can search, filter, and sort. Switch to{' '}
          <strong>Admin</strong> in the header to add, edit, or delete transactions.
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: 'Net (period)', value: formatCurrencyFull(stats.net) },
          { label: 'Inflows', value: formatCurrencyFull(stats.in) },
          { label: 'Outflows', value: formatCurrencyFull(stats.out) },
        ].map((c) => (
          <GlassTransactionsCard key={c.label} card={c} />
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-100/90 bg-white shadow-[var(--shadow-card)] transition-colors dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-slate-950/30">
        <div className="border-b border-slate-100 bg-slate-50/40 px-4 py-4 transition-colors dark:border-slate-800 dark:bg-slate-800/30 sm:px-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">Transactions</h2>
              <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{sorted.length} results</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <label className="relative min-w-0 flex-1 sm:min-w-[220px]">
                <span className="sr-only">Search</span>
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                  </svg>
                </span>
                <input
                  type="search"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value)
                    setPage(1)
                  }}
                  placeholder="Search description, category, date…"
                  className="w-full rounded-xl border border-slate-200/90 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-sky-300 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
                />
              </label>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleExportCsv}
                  disabled={items.length === 0}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white px-3 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700/80"
                >
                  Export CSV
                </button>
                <button
                  type="button"
                  onClick={handleExportJson}
                  disabled={items.length === 0}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white px-3 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700/80"
                >
                  Export JSON
                </button>
                {isAdmin ? (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(null)
                      setAddOpen(true)
                    }}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-sky-500/20 transition hover:from-sky-500 hover:to-cyan-500"
                  >
                    <span className="text-lg leading-none" aria-hidden>
                      +
                    </span>
                    Add transaction
                  </button>
                ) : null}
                <span className="sr-only" id="filter-cat-label">
                  Category
                </span>
                <select
                  aria-labelledby="filter-cat-label"
                  value={categoryFilter}
                  onChange={(e) => {
                    setCategoryFilter(e.target.value)
                    setPage(1)
                  }}
                  className="rounded-xl border border-slate-200/90 bg-white px-3 py-2.5 text-sm font-medium text-slate-800 shadow-sm outline-none transition focus:border-sky-300 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                >
                  <option value="all">All categories</option>
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <span className="sr-only" id="filter-type-label">
                  Type
                </span>
                <select
                  aria-labelledby="filter-type-label"
                  value={typeFilter}
                  onChange={(e) => {
                    setTypeFilter(e.target.value)
                    setPage(1)
                  }}
                  className="rounded-xl border border-slate-200/90 bg-white px-3 py-2.5 text-sm font-medium text-slate-800 shadow-sm outline-none transition focus:border-sky-300 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                >
                  <option value="all">All types</option>
                  <option value="income">Income</option>
                  <option value="expense">Expense</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="hidden overflow-x-auto md:block">
          {showSkeleton ? (
            <TableSkeleton />
          ) : (
          <table className="w-full min-w-[52rem] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-white text-xs font-semibold uppercase tracking-wide text-slate-500 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-400">
                <th className="px-4 py-3 pl-5 lg:pl-6">
                  <button
                    type="button"
                    onClick={() => toggleSort('date')}
                    className="inline-flex items-center gap-1.5 rounded-lg px-1 py-0.5 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                  >
                    Date
                    <SortGlyph active={sortField === 'date'} dir={sortDir} />
                  </button>
                </th>
                <th className="px-4 py-3">Description</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">
                  <button
                    type="button"
                    onClick={() => toggleSort('amount')}
                    className="inline-flex items-center gap-1.5 rounded-lg px-1 py-0.5 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                  >
                    Amount
                    <SortGlyph active={sortField === 'amount'} dir={sortDir} />
                  </button>
                </th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3 pr-5 text-right lg:pr-6">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-800/80">
              {pageRows.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-16 text-center">
                    <div className="mx-auto max-w-sm rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 px-6 py-10 dark:border-slate-700 dark:bg-slate-800/30">
                      <p className="text-sm font-medium text-slate-800 dark:text-slate-200">No data here</p>
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        {items.length === 0
                          ? 'Your ledger is empty. Add a transaction or reset stored data to load samples.'
                          : 'No transactions match your filters — try clearing search or filters.'}
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                pageRows.map((t) => (
                  <tr key={t.id} className="bg-white transition-colors duration-150 hover:bg-sky-50/40 dark:bg-slate-900/40 dark:hover:bg-sky-950/30">
                    <td className="whitespace-nowrap px-4 py-3.5 pl-5 text-slate-600 dark:text-slate-400 lg:pl-6">{formatDisplayDate(t.date)}</td>
                    <td className="max-w-[14rem] px-4 py-3.5 lg:max-w-md">
                      <DescriptionCell t={t} />
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${categoryBadgeClass(t.category)}`}>
                        {t.category}
                      </span>
                    </td>
                    <td
                      className={`whitespace-nowrap px-4 py-3.5 font-semibold tabular-nums ${
                        t.amount >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-slate-100'
                      }`}
                    >
                      {t.amount >= 0 ? '+' : '−'}
                      {formatCurrencyFull(Math.abs(t.amount)).replace(/^-/, '')}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold capitalize ${typeBadge(t.type)}`}>{t.type}</span>
                    </td>
                    <td className="px-4 py-3.5 pr-5 text-right lg:pr-6">
                      <TransactionRowActions transaction={t} isAdmin={isAdmin} {...txActions} />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
          )}
        </div>

        <div className="md:hidden">
          {showSkeleton ? (
            <div className="px-4 py-6">
              <TableSkeleton />
            </div>
          ) : pageRows.length === 0 ? (
            <div className="mx-4 my-10 rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 px-5 py-10 text-center dark:border-slate-700 dark:bg-slate-800/30">
              <p className="text-sm font-medium text-slate-800 dark:text-slate-200">No data here</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {items.length === 0
                  ? 'Your ledger is empty. Add a transaction to get started.'
                  : 'No transactions match your filters.'}
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {pageRows.map((t) => (
                <li key={t.id} className="px-4 py-4 transition-colors duration-150 hover:bg-sky-50/35 dark:hover:bg-sky-950/25">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <DescriptionCell t={t} />
                      <p className="mt-1 text-xs text-slate-500">{formatDisplayDate(t.date)}</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${categoryBadgeClass(t.category)}`}>
                          {t.category}
                        </span>
                        <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold capitalize ${typeBadge(t.type)}`}>{t.type}</span>
                      </div>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-2">
                      <span className={`text-base font-bold tabular-nums ${t.amount >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-slate-100'}`}>
                        {t.amount >= 0 ? '+' : '−'}
                        {formatCurrencyFull(Math.abs(t.amount)).replace(/^-/, '')}
                      </span>
                      <TransactionRowActions transaction={t} isAdmin={isAdmin} {...txActions} />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {!showSkeleton && sorted.length > 0 ? (
          <div className="flex flex-col items-stretch justify-between gap-3 border-t border-slate-100 bg-slate-50/30 px-4 py-3 transition-colors dark:border-slate-800 dark:bg-slate-800/20 sm:flex-row sm:items-center sm:px-5">
            <p className="text-center text-xs text-slate-500 dark:text-slate-400 sm:text-left">
              Page <span className="font-semibold text-slate-700 dark:text-slate-200">{currentPage}</span> of{' '}
              <span className="font-semibold text-slate-700 dark:text-slate-200">{totalPages}</span>
              <span className="text-slate-400 dark:text-slate-600"> · </span>
              {PAGE_SIZE} per page
            </p>
            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => setPage(currentPage - 1)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700/80"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() => setPage(currentPage + 1)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700/80"
              >
                Next
              </button>
            </div>
          </div>
        ) : null}
      </div>

      <TransactionViewModal open={Boolean(viewing)} transaction={viewing} onClose={() => setViewId(null)} />

      {formOpen ? (
        <TransactionFormModal
          key={editingId ? `edit-${editingId}` : 'add'}
          open
          mode={editingId ? 'edit' : 'add'}
          initial={editing}
          onClose={closeFormModal}
          onSave={handleFormSave}
        />
      ) : null}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete transaction?"
        message={
          deleteTarget
            ? `Remove “${deleteTarget.description.slice(0, 48)}${deleteTarget.description.length > 48 ? '…' : ''}” permanently.`
            : ''
        }
        confirmLabel="Delete"
        danger
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (!deleteTarget) return
          const id = deleteTarget.id
          dispatch(deleteTransaction(id))
          if (id === viewId) setViewId(null)
          if (id === editingId) {
            setEditingId(null)
            setAddOpen(false)
          }
          if (changeCatTxn?.id === id) setChangeCatTxn(null)
        }}
      />

      {changeCatTxn ? (
        <ChangeCategoryModal
          key={changeCatTxn.id}
          transaction={changeCatTxn}
          onClose={() => setChangeCatTxn(null)}
          onSave={(id, category) => dispatch(changeTransactionCategory({ id, category }))}
        />
      ) : null}
    </div>
  )
}
