import { useMemo } from 'react'
import type { Reminder } from '../types'
import { DEFAULT_CATEGORIES } from '../data/categories'

export default function PurchasedScreen({ reminders }: { reminders: Reminder[] }) {
  const purchased = reminders.filter(r => r.status === 'purchased')
    .sort((a, b) => b.updated_at.localeCompare(a.updated_at))

  const stats = useMemo(() => {
    const pending = reminders.filter(r => r.status === 'pending' || r.status === 'buying').length
    const today = new Date().toISOString().slice(0, 10)
    const overdue = reminders.filter(r => (r.status === 'pending' || r.status === 'buying') && r.reminder_date < today).length
    const totalSpend = purchased.reduce((sum, r) => sum + (r.estimated_price || 0), 0)
    return { pending, purchased: purchased.length, overdue, totalSpend }
  }, [reminders, purchased])

  return (
    <div className="pb-28">
      <header className="px-5 pt-6">
        <h1 className="font-display text-2xl font-bold text-ink">Purchased</h1>
      </header>

      <div className="mt-4 grid grid-cols-2 gap-3 px-5">
        <StatCard label="Pending" value={stats.pending} icon="⏳" />
        <StatCard label="Purchased" value={stats.purchased} icon="✅" />
        <StatCard label="Overdue" value={stats.overdue} icon="⚠️" accent="coral" />
        <StatCard label="Est. spend" value={`$${stats.totalSpend.toFixed(0)}`} icon="💵" accent="amber" />
      </div>

      <div className="mt-6 space-y-2.5 px-5">
        {purchased.length === 0 && (
          <p className="mt-8 text-center text-sm text-muted">Nothing purchased yet — swipe a reminder right to mark it bought.</p>
        )}
        {purchased.map(r => {
          const category = DEFAULT_CATEGORIES.find(c => c.id === r.category)
          return (
            <div key={r.id} className="flex items-center gap-3 rounded-card border border-line bg-surface p-4 opacity-80">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-raised text-lg">{category?.emoji || '📦'}</div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-ink line-through decoration-muted">{r.item_name}</p>
                <p className="text-xs text-muted">{new Date(r.updated_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</p>
              </div>
              {r.estimated_price != null && <span className="text-sm font-semibold text-sage">${r.estimated_price}</span>}
            </div>
          )
        })}
      </div>
    </div>
  )
}

function StatCard({ label, value, icon, accent }: { label: string; value: string | number; icon: string; accent?: 'coral' | 'amber' }) {
  const color = accent === 'coral' ? 'text-coral' : accent === 'amber' ? 'text-amber' : 'text-ink'
  return (
    <div className="rounded-card border border-line bg-surface p-4">
      <div className="flex items-center justify-between">
        <span className="text-lg">{icon}</span>
        <span className={`font-display text-xl font-bold ${color}`}>{value}</span>
      </div>
      <p className="mt-1 text-xs font-medium text-muted">{label}</p>
    </div>
  )
}
