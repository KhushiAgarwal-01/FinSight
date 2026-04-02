import { useEffect, useRef, useState } from 'react'

export function TransactionRowActions({
  transaction,
  isAdmin,
  onView,
  onEdit,
  onDelete,
  onDuplicate,
  onChangeCategory,
  onToggleImportant,
  onTogglePin,
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const wrapRef = useRef(null)

  useEffect(() => {
    if (!menuOpen) return
    const handler = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setMenuOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [menuOpen])

  const itemClass =
    'flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm text-slate-700 transition hover:bg-slate-50'

  return (
    <div ref={wrapRef} className="relative flex items-center justify-end gap-0.5 sm:gap-1">
      <button
        type="button"
        onClick={() => onView(transaction)}
        className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-sky-600"
        title="View details"
        aria-label="View details"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        </svg>
      </button>

      {isAdmin ? (
        <>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className={`rounded-lg p-1.5 transition-colors hover:bg-slate-100 ${menuOpen ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:text-slate-900'}`}
            title="More actions"
            aria-label="More actions"
            aria-expanded={menuOpen}
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z" />
            </svg>
          </button>

          {menuOpen ? (
            <div
              className="absolute right-0 top-full z-50 mt-1 w-[min(100vw-2rem,15.5rem)] origin-top-right rounded-xl border border-slate-200/90 bg-white py-1 shadow-xl shadow-slate-900/15 animate-modal-panel"
              role="menu"
            >
              <button
                type="button"
                role="menuitem"
                className={itemClass}
                onClick={() => {
                  setMenuOpen(false)
                  onEdit(transaction)
                }}
              >
                <span aria-hidden>✏️</span> Edit transaction
              </button>
              <button
                type="button"
                role="menuitem"
                className={`${itemClass} text-rose-700 hover:bg-rose-50`}
                onClick={() => {
                  setMenuOpen(false)
                  onDelete(transaction)
                }}
              >
                <span aria-hidden>🗑️</span> Delete transaction
              </button>
              <button
                type="button"
                role="menuitem"
                className={itemClass}
                onClick={() => {
                  setMenuOpen(false)
                  onDuplicate(transaction)
                }}
              >
                <span aria-hidden>📋</span> Duplicate
              </button>
              <button
                type="button"
                role="menuitem"
                className={itemClass}
                onClick={() => {
                  setMenuOpen(false)
                  onChangeCategory(transaction)
                }}
              >
                <span aria-hidden>🏷️</span> Change category
              </button>
              <button
                type="button"
                role="menuitem"
                className={itemClass}
                onClick={() => {
                  setMenuOpen(false)
                  onToggleImportant(transaction)
                }}
              >
                <span aria-hidden>⭐</span> Mark important
              </button>
              <button
                type="button"
                role="menuitem"
                className={itemClass}
                onClick={() => {
                  setMenuOpen(false)
                  onTogglePin(transaction)
                }}
              >
                <span aria-hidden>📌</span> Pin transaction
              </button>
            </div>
          ) : null}
        </>
      ) : null}
    </div>
  )
}
