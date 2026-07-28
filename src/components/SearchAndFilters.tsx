export type FilterKey = 'all' | 'today' | 'tomorrow' | 'week' | 'month' | 'high' | 'medium' | 'low'

const FILTERS: { id: FilterKey; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'today', label: 'Today' },
  { id: 'tomorrow', label: 'Tomorrow' },
  { id: 'week', label: 'This week' },
  { id: 'month', label: 'This month' },
  { id: 'high', label: '🔴 High' },
  { id: 'medium', label: '🟡 Medium' },
  { id: 'low', label: '🟢 Low' }
]

export default function SearchAndFilters({
  query,
  onQuery,
  filter,
  onFilter
}: {
  query: string
  onQuery: (v: string) => void
  filter: FilterKey
  onFilter: (f: FilterKey) => void
}) {
  return (
    <div className="space-y-3 px-5 pt-3">
      <input
        value={query}
        onChange={e => onQuery(e.target.value)}
        placeholder="Search item, category, store, notes…"
        className="w-full rounded-2xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-muted outline-none focus:border-amber"
      />
      <div className="flex gap-2 overflow-x-auto pb-1">
        {FILTERS.map(f => (
          <button
            key={f.id}
            onClick={() => onFilter(f.id)}
            className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium ${
              filter === f.id ? 'border-amber bg-amber-soft text-amber' : 'border-line bg-surface text-muted'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  )
}
