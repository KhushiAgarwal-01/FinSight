/**
 * Mock ledger rows — income positive, expense negative (USD).
 * `date` ISO `yyyy-mm-dd` for sorting.
 */
export const mockTransactions = [
  { id: 'tx-001', date: '2026-03-28', description: 'Salary deposit — Acme Corp', category: 'Income', amount: 4200, type: 'income' },
  { id: 'tx-002', date: '2026-03-27', description: 'Rent — March', category: 'Housing', amount: -1450, type: 'expense' },
  { id: 'tx-003', date: '2026-03-27', description: 'Whole Foods Market', category: 'Food & dining', amount: -86.42, type: 'expense' },
  { id: 'tx-004', date: '2026-03-26', description: 'Cloud hosting — annual proration', category: 'Subscriptions', amount: -29, type: 'expense' },
  { id: 'tx-005', date: '2026-03-26', description: 'Uber trip', category: 'Transport', amount: -24.5, type: 'expense' },
  { id: 'tx-006', date: '2026-03-25', description: 'Freelance invoice #1042', category: 'Income', amount: 850, type: 'income' },
  { id: 'tx-007', date: '2026-03-25', description: 'Amazon — electronics', category: 'Shopping', amount: -132.99, type: 'expense' },
  { id: 'tx-008', date: '2026-03-24', description: 'Electric utility', category: 'Housing', amount: -78.2, type: 'expense' },
  { id: 'tx-009', date: '2026-03-24', description: 'Coffee shop', category: 'Food & dining', amount: -12.75, type: 'expense' },
  { id: 'tx-010', date: '2026-03-23', description: 'Gym membership', category: 'Subscriptions', amount: -49.99, type: 'expense' },
  { id: 'tx-011', date: '2026-03-22', description: 'Pharmacy', category: 'Healthcare', amount: -34.6, type: 'expense' },
  { id: 'tx-012', date: '2026-03-21', description: 'Transit pass reload', category: 'Transport', amount: -45, type: 'expense' },
  { id: 'tx-013', date: '2026-03-20', description: 'Restaurant — team dinner', category: 'Food & dining', amount: -67.3, type: 'expense' },
  { id: 'tx-014', date: '2026-03-19', description: 'Dividend payout', category: 'Income', amount: 42.15, type: 'income' },
  { id: 'tx-015', date: '2026-03-18', description: 'Home supplies', category: 'Shopping', amount: -56.0, type: 'expense' },
  { id: 'tx-016', date: '2026-03-17', description: 'Streaming bundle', category: 'Subscriptions', amount: -16.99, type: 'expense' },
  { id: 'tx-017', date: '2026-03-16', description: 'ATM withdrawal', category: 'Other', amount: -100, type: 'expense' },
  { id: 'tx-018', date: '2026-03-15', description: 'Farmer’s market', category: 'Food & dining', amount: -38.2, type: 'expense' },
  { id: 'tx-019', date: '2026-03-14', description: 'Car insurance', category: 'Transport', amount: -128, type: 'expense' },
  { id: 'tx-020', date: '2026-03-12', description: 'Bonus — Q1 performance', category: 'Income', amount: 1200, type: 'income' },
  { id: 'tx-021', date: '2026-03-10', description: 'Charity donation', category: 'Other', amount: -50, type: 'expense' },
  { id: 'tx-022', date: '2026-03-08', description: 'Plumber — leak repair', category: 'Housing', amount: -220, type: 'expense' },
  { id: 'tx-023', date: '2026-03-05', description: 'Bookstore', category: 'Shopping', amount: -28.4, type: 'expense' },
  { id: 'tx-024', date: '2026-03-02', description: 'Dental checkup', category: 'Healthcare', amount: -95, type: 'expense' },
]

export function getUniqueCategories(transactions) {
  const set = new Set(transactions.map((t) => t.category))
  return [...set].sort()
}

/** All categories available in forms (filters include any from data + these) */
export const ALL_CATEGORY_OPTIONS = [
  'Income',
  'Housing',
  'Food & dining',
  'Transport',
  'Subscriptions',
  'Shopping',
  'Healthcare',
  'Other',
]
