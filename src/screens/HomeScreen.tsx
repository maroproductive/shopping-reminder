import { useMemo, useState } from 'react'
import type { Reminder } from '../types'
import ReminderCard from '../components/ReminderCard'
import SearchAndFilters, { FilterKey } from '../components/SearchAndFilters'

const DAY_MS = 86400000

function toDateOnly(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate())
}

export default function HomeScreen({
  reminders,
  onPurchase,
  onDelete,
  onEdit
}: {
  reminders: Reminder[]
  onPurchase: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (r: Reminder) => void
}) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<FilterKey>('all')

  const active = reminders.filter(r => r.status === 'pending' || r.status === 'buying')

  const filtered = useMemo(() => {
    const today = toDateOnly(new Date())
    return active.filter(r => {
      if (query) {
        const q = query.toLowerCase()
        const hay = `${r.item_name} ${r.category} ${r.store ?? ''} ${r.notes ?? ''}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      if (filter === 'high' || filter === 'medium' || filter === 'low') return r.priority === filter
      if (filter === 'all') return true
      const rd = toDateOnly(new Date(r.reminder_date + 'T00:00:00'))
      const diffDays = Math.round((rd.getTime() - today.getTime()) / DAY_MS)
      if (filter === 'today') return diffDays === 0
      if (filter === 'tomorrow') return diffDays === 1
      if (filter === 'week') return diffDays >= 0 && diffDays <= 7
      if (filter === 'month') return diffDays >= 0 && diffDays <= 31
      return true
    })
  }, [active, query, filter])

  const groups = useMemo(() => {
    const today = toDateOnly(new Date())
    const buckets: Record<'Today' | 'Tomorrow' | 'Upcoming' | 'Overdue', Reminder[]> = {
      Overdue: [], Today: [], Tomorrow: [], Upcoming: []
    }
    for (const r of filtered) {
      const rd = toDateOnly(new Date(r.reminder_date + 'T00:00:00'))
      const diffDays = Math.round((rd.getTime() - today.getTime()) / DAY_MS)
      if (diffDays < 0) buckets.Overdue.push(r)
      else if (diffDays === 0) buckets.Today.push(r)
      else if (diffDays === 1) buckets.Tomorrow.push(r)
      else buckets.Upcoming.push(r)
    }
    return buckets
  }, [filtered])

  const order: (keyof typeof groups)[] = ['Overdue', 'Today', 'Tomorrow', 'Upcoming']

  return (
    <div className="pb-28">
      <header className="px-5 pt-6">
        <p className="text-xs font-medium uppercase tracking-wide text-muted">Welcome back</p>
        <h1 className="font-display text-2xl font-bold text-ink">What's on your list?</h1>
      </header>

      <SearchAndFilters query={query} onQuery={setQuery} filter={filter} onFilter={setFilter} />

      <div className="mt-2 space-y-6 px-5 pt-4">
        {order.every(k => groups[k].length === 0) && (
          <div className="mt-16 flex flex-col items-center gap-2 text-center">
            <span className="text-4xl">🏷️</span>
            <p className="font-display text-base font-semibold text-ink">Nothing to remember yet</p>
            <p className="max-w-[220px] text-sm text-muted">Tap the + button to add something you need to buy.</p>
          </div>
        )}
        {order.map(key => groups[key].length > 0 && (
          <section key={key}>
            <h2 className={`mb-2 text-sm font-bold ${key === 'Overdue' ? 'text-coral' : 'text-muted'}`}>
              {key} · {groups[key].length}
            </h2>
            <div className="space-y-2.5">
              {groups[key].map(r => (
                <ReminderCard
                  key={r.id}
                  reminder={r}
                  onPurchase={() => onPurchase(r.id)}
                  onDelete={() => onDelete(r.id)}
                  onEdit={() => onEdit(r)}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
