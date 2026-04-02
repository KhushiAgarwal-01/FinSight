import { pieColors } from '../../data/mockFinance'

/** Wraps long category labels so Recharts default legend does not overflow the card */
export function SpendingCategoryLegend({ data }) {
  if (!data?.length) return null
  return (
    <ul className="mt-3 flex flex-wrap justify-center gap-x-3 gap-y-2 px-1 pb-1" aria-label="Category legend">
      {data.map((entry, i) => (
        <li
          key={entry.name}
          className="flex max-w-[calc(50%-0.375rem)] min-w-0 items-center gap-2 sm:max-w-[calc(33.333%-0.5rem)] md:max-w-none"
        >
          <span className="h-2 w-2 shrink-0 rounded-full ring-1 ring-white/80 dark:ring-slate-900/80" style={{ backgroundColor: pieColors[i % pieColors.length] }} />
          <span
            className="truncate text-left text-[11px] font-medium leading-tight text-slate-600 dark:text-slate-300"
            title={entry.name}
          >
            {entry.name}
          </span>
        </li>
      ))}
    </ul>
  )
}
