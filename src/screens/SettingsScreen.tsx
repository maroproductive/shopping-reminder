import { useState, type ChangeEvent, type ReactNode } from 'react'
import type { Reminder } from '../types'
import { isSupabaseConfigured } from '../lib/supabase'

export default function SettingsScreen({ reminders }: { reminders: Reminder[] }) {
  const [darkMode, setDarkMode] = useState(true)
  const [notifications, setNotifications] = useState(true)
  const [defaultTime, setDefaultTime] = useState('18:00')

  function exportData() {
    const blob = new Blob([JSON.stringify(reminders, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `nudge-export-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  function importData(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result as string)
        localStorage.setItem('nudge_reminders_v1', JSON.stringify(parsed))
        window.location.reload()
      } catch {
        alert('That file could not be read as a Nudge export.')
      }
    }
    reader.readAsText(file)
  }

  return (
    <div className="pb-28">
      <header className="px-5 pt-6">
        <h1 className="font-display text-2xl font-bold text-ink">Settings</h1>
      </header>

      <div className="mt-4 space-y-6 px-5">
        <Section title="Appearance">
          <Row label="Dark mode" desc="Nudge is dark-mode first">
            <Toggle checked={darkMode} onChange={setDarkMode} />
          </Row>
        </Section>

        <Section title="Notifications">
          <Row label="Local reminders" desc="Get nudged at the time you set">
            <Toggle checked={notifications} onChange={setNotifications} />
          </Row>
          <Row label="Default reminder time" desc="Used when no time is set">
            <input
              type="time"
              value={defaultTime}
              onChange={e => setDefaultTime(e.target.value)}
              className="rounded-xl border border-line bg-raised px-3 py-2 text-sm text-ink"
            />
          </Row>
        </Section>

        <Section title="Data">
          <Row label="Export data" desc={`${reminders.length} reminders as JSON`}>
            <button onClick={exportData} className="rounded-xl bg-amber-soft px-3 py-2 text-sm font-semibold text-amber">Export</button>
          </Row>
          <Row label="Import data" desc="Restore from a Nudge export">
            <label className="cursor-pointer rounded-xl bg-raised px-3 py-2 text-sm font-semibold text-ink">
              Import
              <input type="file" accept="application/json" onChange={importData} className="hidden" />
            </label>
          </Row>
        </Section>

        <Section title="Sync">
          <Row label="Supabase" desc={isSupabaseConfigured ? 'Connected — syncing across devices' : 'Not connected — data stays on this device'}>
            <span className={`h-2.5 w-2.5 rounded-full ${isSupabaseConfigured ? 'bg-sage' : 'bg-muted'}`} />
          </Row>
        </Section>
      </div>
    </div>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-2 text-xs font-bold uppercase tracking-wide text-muted">{title}</h2>
      <div className="divide-y divide-line rounded-card border border-line bg-surface">{children}</div>
    </section>
  )
}

function Row({ label, desc, children }: { label: string; desc: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 p-4">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-ink">{label}</p>
        <p className="text-xs text-muted">{desc}</p>
      </div>
      {children}
    </div>
  )
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${checked ? 'bg-amber' : 'bg-line'}`}
    >
      <span className={`absolute top-1 h-5 w-5 rounded-full bg-base transition-transform ${checked ? 'translate-x-6' : 'translate-x-1'}`} />
    </button>
  )
}
