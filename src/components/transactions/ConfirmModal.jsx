import { ModalShell } from './ModalShell'

export function ConfirmModal({ open, title, message, confirmLabel, danger, onClose, onConfirm }) {
  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title={title}
      description={message}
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
              onConfirm()
              onClose()
            }}
            className={`rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-md transition ${
              danger
                ? 'bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500'
                : 'bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-sky-500 hover:to-cyan-500'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      }
    >
      <p className="text-sm text-slate-600">This cannot be undone.</p>
    </ModalShell>
  )
}
