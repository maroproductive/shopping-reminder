import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import BottomNav, { Tab } from './components/BottomNav'
import FAB from './components/FAB'
import AddReminderSheet from './components/AddReminderSheet'
import HomeScreen from './screens/HomeScreen'
import CalendarScreen from './screens/CalendarScreen'
import PurchasedScreen from './screens/PurchasedScreen'
import SettingsScreen from './screens/SettingsScreen'
import { useReminders } from './hooks/useReminders'
import type { Reminder } from './types'

export default function App() {
  const [tab, setTab] = useState<Tab>('home')
  const [sheetOpen, setSheetOpen] = useState(false)
  const [editing, setEditing] = useState<Reminder | null>(null)
  const { reminders, loading, addReminder, updateReminder, setStatus, deleteReminder } = useReminders()

  function openAdd() {
    setEditing(null)
    setSheetOpen(true)
  }

  function openEdit(r: Reminder) {
    setEditing(r)
    setSheetOpen(true)
  }

  async function handleSave(data: Parameters<typeof addReminder>[0]) {
    if (editing) {
      await updateReminder(editing.id, data)
    } else {
      await addReminder(data)
    }
    setSheetOpen(false)
    setEditing(null)
  }

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-base">
        <span className="animate-pulse text-2xl">🏷️</span>
      </div>
    )
  }

  return (
    <div className="mx-auto min-h-screen max-w-md bg-base">
      {tab === 'home' && (
        <HomeScreen
          reminders={reminders}
          onPurchase={id => setStatus(id, 'purchased')}
          onDelete={id => deleteReminder(id)}
          onEdit={openEdit}
        />
      )}
      {tab === 'calendar' && (
        <CalendarScreen
          reminders={reminders}
          onPurchase={id => setStatus(id, 'purchased')}
          onDelete={id => deleteReminder(id)}
          onEdit={openEdit}
        />
      )}
      {tab === 'purchased' && <PurchasedScreen reminders={reminders} />}
      {tab === 'settings' && <SettingsScreen reminders={reminders} />}

      {(tab === 'home' || tab === 'calendar') && <FAB onClick={openAdd} />}
      <BottomNav active={tab} onChange={setTab} />

      <AnimatePresence>
        {sheetOpen && (
          <AddReminderSheet
            initial={editing}
            onSave={handleSave}
            onClose={() => { setSheetOpen(false); setEditing(null) }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
