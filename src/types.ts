export type Priority = 'high' | 'medium' | 'low'

export type Status = 'pending' | 'buying' | 'purchased' | 'cancelled'

export type RepeatType = 'never' | 'daily' | 'weekly' | 'monthly' | 'yearly'

export interface Category {
  id: string
  label: string
  emoji: string
  isCustom?: boolean
}

export interface Reminder {
  id: string
  item_name: string
  category: string
  reminder_date: string // ISO date, YYYY-MM-DD
  reminder_time: string | null // HH:MM
  priority: Priority
  status: Status
  store: string | null
  estimated_price: number | null
  notes: string | null
  photo_url: string | null
  repeat_type: RepeatType
  created_at: string
  updated_at: string
}

export type NewReminder = Omit<Reminder, 'id' | 'created_at' | 'updated_at' | 'status'> & {
  status?: Status
}
