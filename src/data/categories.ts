import type { Category, Priority, Status } from '../types'

export const DEFAULT_CATEGORIES: Category[] = [
  { id: 'food', label: 'Food & Drinks', emoji: '🍎' },
  { id: 'personal-care', label: 'Personal Care', emoji: '🧴' },
  { id: 'clothing', label: 'Clothing', emoji: '👕' },
  { id: 'electronics', label: 'Electronics', emoji: '💻' },
  { id: 'home', label: 'Home', emoji: '🏠' },
  { id: 'car', label: 'Car', emoji: '🚗' },
  { id: 'health', label: 'Health', emoji: '💊' },
  { id: 'gifts', label: 'Gifts', emoji: '🎁' },
  { id: 'books', label: 'Books', emoji: '📚' },
  { id: 'other', label: 'Other', emoji: '📦' }
]

export const PRIORITY_META: Record<Priority, { label: string; color: string; bg: string; dot: string }> = {
  high: { label: 'High', color: 'text-coral', bg: 'bg-coral-soft', dot: '🔴' },
  medium: { label: 'Medium', color: 'text-amber', bg: 'bg-amber-soft', dot: '🟡' },
  low: { label: 'Low', color: 'text-sage', bg: 'bg-sage-soft', dot: '🟢' }
}

export const STATUS_META: Record<Status, { label: string; icon: string }> = {
  pending: { label: 'Pending', icon: '⏳' },
  buying: { label: 'Buying', icon: '🛒' },
  purchased: { label: 'Purchased', icon: '✅' },
  cancelled: { label: 'Cancelled', icon: '❌' }
}
