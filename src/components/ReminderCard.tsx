import { useSwipeable } from 'react-swipeable'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import type { Reminder } from '../types'
import { DEFAULT_CATEGORIES, PRIORITY_META } from '../data/categories'

export default function ReminderCard({
  reminder,
  onPurchase,
  onDelete,
  onEdit
}: {
  reminder: Reminder
  onPurchase: () => void
  onDelete: () => void
  onEdit: () => void
}) {
  const [offset, setOffset] = useState(0)
  const category = DEFAULT_CATEGORIES.find(c => c.id === reminder.category)
  const priority = PRIORITY_META[reminder.priority]

  const handlers = useSwipeable({
    onSwiping: (e) => {
      if (e.dir === 'Left' || e.dir === 'Right') setOffset(e.deltaX)
    },
    onSwipedRight: () => {
      if (offset > 80) onPurchase()
      setOffset(0)
    },
    onSwipedLeft: () => {
      if (offset < -80) onDelete()
      setOffset(0)
    },
    trackMouse: true
  })

  return (
    <div className="relative overflow-hidden rounded-card">
      <div className="absolute inset-0 flex items-center justify-between px-5">
        <span className="text-sm font-semibold text-sage">✅ Purchased</span>
        <span className="text-sm font-semibold text-coral">Delete 🗑️</span>
      </div>
      <motion.div
        {...handlers}
        animate={{ x: offset }}
        transition={{ type: 'tween', duration: 0 }}
        onDoubleClick={onEdit}
        className="tag-notch relative flex items-center gap-3 rounded-card border border-line bg-surface p-4 shadow-card active:scale-[0.99]"
        style={{ touchAction: 'pan-y' }}
      >
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-raised text-xl">
          {category?.emoji || '📦'}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-[15px] font-semibold text-ink">{reminder.item_name}</p>
          <p className="mt-0.5 text-xs text-muted">
            {formatDate(reminder.reminder_date)}
            {reminder.reminder_time ? ` · ${reminder.reminder_time}` : ''}
            {reminder.store ? ` · ${reminder.store}` : ''}
          </p>
        </div>
        <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${priority.bg} ${priority.color}`}>
          {priority.dot} {priority.label}
        </span>
      </motion.div>
    </div>
  )
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}
