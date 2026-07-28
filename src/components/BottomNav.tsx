export type Tab = 'home' | 'calendar' | 'purchased' | 'settings'

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'home', label: 'Home', icon: '🏷️' },
  { id: 'calendar', label: 'Calendar', icon: '📅' },
  { id: 'purchased', label: 'Purchased', icon: '✅' },
  { id: 'settings', label: 'Settings', icon: '⚙️' }
]

export default function BottomNav({ active, onChange }: { active: Tab; onChange: (t: Tab) => void }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-line bg-surface/95 backdrop-blur px-2 pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex max-w-md items-center justify-around">
        {TABS.map(tab => {
          const isActive = tab.id === active
          return (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className="flex flex-1 flex-col items-center gap-1 py-2.5 transition-colors"
            >
              <span className={`text-xl transition-transform ${isActive ? 'scale-110' : 'opacity-60'}`}>{tab.icon}</span>
              <span className={`text-[11px] font-medium ${isActive ? 'text-amber' : 'text-muted'}`}>{tab.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
