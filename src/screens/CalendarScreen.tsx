import { useMemo, useState } from 'react'
import type { Reminder } from '../types'
import ReminderCard from '../components/ReminderCard'

function pad(n: number) { return n.toString().padStart(2, '0') }
function toKey(y: number, m: number, d: number) { return `${y}-${pad(m + 1)}-${pad(d)}` }

export default function CalendarScreen({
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
  const [cursor, setCursor] = useState(() => { const d = new Date(); return { y: d.getFullYear(), m: d.getMonth() } })
  const [selected, setSelected] = useState<string>(() => new Date().toISOString().slice(0, 10))

  const byDate = useMemo(() => {
    const map: Record<string, Reminder[]> = {}
    for (const r of reminders) {
      if (r.status === 'cancelled') continue
      map[r.reminder_date] = map[r.reminder_date] || []
      map[r.reminder_date].push(r)
    }
    return map
  }, [reminders])

  const firstOfMonth = new Date(cursor.y, cursor.m, 1)
  const startWeekday = firstOfMonth.getDay()
  const daysInMonth = new Date(cursor.y, cursor.m + 1, 0).getDate()
  const cells: (number | null)[] = [...Array(startWeekday).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)]

  const monthLabel = firstOfMonth.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })
  const selectedReminders = byDate[selected] || []

  return (
    <div className="pb-28">
      <header className="flex items-center justify-between px-5 pt-6">
        <button onClick={() => setCursor(c => c.m === 0 ? { y: c.y - 1, m: 11 } : { y: c.y, m: c.m - 1 })} className="p-2 text-muted">‹</button>
        <h1 className="font-display text-lg font-bold text-ink">{monthLabel}</h1>
        <button onClick={() => setCursor(c => c.m === 11 ? { y: c.y + 1, m: 0 } : { y: c.y, m: c.m + 1 })} className="p-2 text-muted">›</button>
      </header>

      <div className="mt-4 grid grid-cols-7 gap-1.5 px-5 text-center text-[11px] font-semibold text-muted">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <div key={i}>{d}</div>)}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1.5 px-5">
        {cells.map((day, i) => {
          if (day === null) return <div key={i} />
          const key = toKey(cursor.y, cursor.m, day)
          const hasItems = (byDate[key] || []).length > 0
          const isSelected = key === selected
          const isToday = key === new Date().toISOString().slice(0, 10)
          return (
            <button
              key={i}
              onClick={() => setSelected(key)}
              className={`relative aspect-square rounded-xl text-sm font-medium ${
                isSelected ? 'bg-amber text-base' : isToday ? 'border border-amber text-amber' : 'text-ink'
              }`}
            >
              {day}
              {hasItems && !isSelected && (
                <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-amber" />
              )}
            </button>
          )
        })}
      </div>

      <div className="mt-6 space-y-2.5 px-5">
        <h2 className="mb-2 text-sm font-bold text-muted">
          {new Date(selected + 'T00:00:00').toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}
        </h2>
        {selectedReminders.length === 0 && (
          <p className="text-sm text-muted">Nothing planned for this day.</p>
        )}
        {selectedReminders.map(r => (
          <ReminderCard
            key={r.id}
            reminder={r}
            onPurchase={() => onPurchase(r.id)}
            onDelete={() => onDelete(r.id)}
            onEdit={() => onEdit(r)}
          />
        ))}
      </div>
    </div>
  )
}
