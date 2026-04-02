function escapeCsvField(value) {
  const s = String(value ?? '')
  if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`
  return s
}

/** @param {{ id: string, date: string, description: string, category: string, type: string, amount: number }[]} items */
export function transactionsToCsv(items) {
  const header = ['id', 'date', 'description', 'category', 'type', 'amount', 'isImportant', 'isPinned']
  const lines = [
    header.join(','),
    ...items.map((t) =>
      [
        escapeCsvField(t.id),
        escapeCsvField(t.date),
        escapeCsvField(t.description),
        escapeCsvField(t.category),
        escapeCsvField(t.type),
        escapeCsvField(t.amount),
        escapeCsvField(t.isImportant),
        escapeCsvField(t.isPinned),
      ].join(','),
    ),
  ]
  return lines.join('\r\n')
}

export function transactionsToJson(items) {
  return `${JSON.stringify(items, null, 2)}\n`
}

export function downloadBlob(filename, text, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([text], { type: mime })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.rel = 'noopener'
  a.click()
  URL.revokeObjectURL(url)
}
