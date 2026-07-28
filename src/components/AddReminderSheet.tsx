import { useState } from 'react'
import { motion } from 'framer-motion'
import { DEFAULT_CATEGORIES } from '../data/categories'
import type { NewReminder, Priority, RepeatType, Reminder } from '../types'

const TODAY = new Date().toISOString().slice(0, 10)

export default function AddReminderSheet({
  initial,
  onSave,
  onClose
}: {
  initial?: Reminder | null
  onSave: (data: NewReminder) => void
  onClose: () => void
}) {
  const [name, setName] = useState(initial?.item_name ?? '')
  const [category, setCategory] = useState(initial?.category ?? DEFAULT_CATEGORIES[0].id)
  const [date, setDate] = useState(initial?.reminder_date ?? TODAY)
  const [time, setTime] = useState(initial?.reminder_time ?? '')
  const [priority, setPriority] = useState<Priority>(initial?.priority ?? 'medium')
  const [store, setStore] = useState(initial?.store ?? '')
  const [price, setPrice] = useState(initial?.estimated_price?.toString() ?? '')
  const [notes, setNotes] = useState(initial?.notes ?? '')
  const [repeat, setRepeat] = useState<RepeatType>(initial?.repeat_type ?? 'never')
  const [showMore, setShowMore] = useState(false)

  const canSave = name.trim().length > 0

  function handleSave() {
    if (!canSave) return
    onSave({
      item_name: name.trim(),
      category,
      reminder_date: date,
      reminder_time: time || null,
      priority,
      store: store.trim() || null,
      estimated_price: price ? Number(price) : null,
      notes: notes.trim() || null,
      photo_url: initial?.photo_url ?? null,
      repeat_type: repeat
    })
  }

  return (
    <div className="fixed inset-0 z-40 flex items-end bg-black/60" onClick={onClose}>
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        onClick={e => e.stopPropagation()}
        className="max-h-[90vh] w-full overflow-y-auto rounded-t-[28px] border-t border-line bg-surface p-5 pb-[calc(env(safe-area-inset-bottom)+24px)]"
      >
        <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-line" />
        <h2 className="font-display text-lg font-bold text-ink">
          {initial ? 'Edit reminder' : 'New reminder'}
        </h2>

        <div className="mt-4 space-y-4">
          <input
            autoFocus
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="What do you need to buy?"
            className="w-full rounded-2xl border border-line bg-raised px-4 py-3.5 text-base text-ink placeholder:text-muted focus:border-amber outline-none"
          />

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">Category</p>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {DEFAULT_CATEGORIES.map(c => (
                <button
                  key={c.id}
                  onClick={() => setCategory(c.id)}
                  className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-2 text-sm ${
                    category === c.id ? 'border-amber bg-amber-soft text-amber' : 'border-line bg-raised text-muted'
                  }`}
                >
                  <span>{c.emoji}</span>
                  <span>{c.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <div className="flex-1">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">Date</p>
              <input
                type="date"
                value={date}
                onChange={e => setDate(e.target.value)}
                className="w-full rounded-2xl border border-line bg-raised px-3 py-3 text-sm text-ink outline-none focus:border-amber"
              />
            </div>
            <div className="flex-1">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">Time</p>
              <input
                type="time"
                value={time}
                onChange={e => setTime(e.target.value)}
                className="w-full rounded-2xl border border-line bg-raised px-3 py-3 text-sm text-ink outline-none focus:border-amber"
              />
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">Priority</p>
            <div className="flex gap-2">
              {(['high', 'medium', 'low'] as Priority[]).map(p => (
                <button
                  key={p}
                  onClick={() => setPriority(p)}
                  className={`flex-1 rounded-2xl border px-3 py-2.5 text-sm font-medium capitalize ${
                    priority === p ? 'border-amber bg-amber-soft text-amber' : 'border-line bg-raised text-muted'
                  }`}
                >
                  {p === 'high' ? '🔴' : p === 'medium' ? '🟡' : '🟢'} {p}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => setShowMore(s => !s)}
            className="text-sm font-medium text-amber"
          >
            {showMore ? '− Fewer options' : '+ Store, price, notes, repeat'}
          </button>

          {showMore && (
            <div className="space-y-4">
              <input
                value={store}
                onChange={e => setStore(e.target.value)}
                placeholder="Store (optional)"
                className="w-full rounded-2xl border border-line bg-raised px-4 py-3 text-sm text-ink placeholder:text-muted outline-none focus:border-amber"
              />
              <input
                value={price}
                onChange={e => setPrice(e.target.value.replace(/[^0-9.]/g, ''))}
                placeholder="Estimated price (optional)"
                inputMode="decimal"
                className="w-full rounded-2xl border border-line bg-raised px-4 py-3 text-sm text-ink placeholder:text-muted outline-none focus:border-amber"
              />
              <textarea
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder="Notes (optional)"
                rows={2}
                className="w-full rounded-2xl border border-line bg-raised px-4 py-3 text-sm text-ink placeholder:text-muted outline-none focus:border-amber"
              />
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">Repeat</p>
                <div className="flex flex-wrap gap-2">
                  {(['never', 'daily', 'weekly', 'monthly', 'yearly'] as RepeatType[]).map(r => (
                    <button
                      key={r}
                      onClick={() => setRepeat(r)}
                      className={`rounded-full border px-3 py-1.5 text-xs capitalize ${
                        repeat === r ? 'border-amber bg-amber-soft text-amber' : 'border-line bg-raised text-muted'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 rounded-2xl border border-line py-3.5 text-sm font-semibold text-muted"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!canSave}
            className="flex-1 rounded-2xl bg-amber py-3.5 text-sm font-bold text-base disabled:opacity-40"
          >
            Save reminder
          </button>
        </div>
      </motion.div>
    </div>
  )
}
