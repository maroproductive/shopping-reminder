import { useCallback, useEffect, useState } from 'react'
import { supabase, isSupabaseConfigured } from '../lib/supabase'
import type { NewReminder, Reminder, Status } from '../types'

const STORAGE_KEY = 'nudge_reminders_v1'

function loadLocal(): Reminder[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveLocal(reminders: Reminder[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reminders))
}

function uid() {
  return crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

export function useReminders() {
  const [reminders, setReminders] = useState<Reminder[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      if (isSupabaseConfigured) {
        const { data, error } = await supabase
          .from('shopping_reminders')
          .select('*')
          .order('reminder_date', { ascending: true })
        if (!error && data) {
          setReminders(data as Reminder[])
          saveLocal(data as Reminder[])
          setLoading(false)
          return
        }
      }
      setReminders(loadLocal())
      setLoading(false)
    }
    load()
  }, [])

  const persist = useCallback((next: Reminder[]) => {
    setReminders(next)
    saveLocal(next)
  }, [])

  const addReminder = useCallback(async (input: NewReminder) => {
    const now = new Date().toISOString()
    const reminder: Reminder = {
      id: uid(),
      status: 'pending',
      ...input,
      created_at: now,
      updated_at: now
    }
    persist([reminder, ...reminders])
    if (isSupabaseConfigured) {
      await supabase.from('shopping_reminders').insert(reminder)
    }
    return reminder
  }, [reminders, persist])

  const updateReminder = useCallback(async (id: string, patch: Partial<Reminder>) => {
    const next = reminders.map(r => r.id === id ? { ...r, ...patch, updated_at: new Date().toISOString() } : r)
    persist(next)
    if (isSupabaseConfigured) {
      await supabase.from('shopping_reminders').update({ ...patch, updated_at: new Date().toISOString() }).eq('id', id)
    }
  }, [reminders, persist])

  const setStatus = useCallback((id: string, status: Status) => updateReminder(id, { status }), [updateReminder])

  const deleteReminder = useCallback(async (id: string) => {
    persist(reminders.filter(r => r.id !== id))
    if (isSupabaseConfigured) {
      await supabase.from('shopping_reminders').delete().eq('id', id)
    }
  }, [reminders, persist])

  return { reminders, loading, addReminder, updateReminder, setStatus, deleteReminder }
}
