export default function FAB({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-24 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-amber text-2xl font-bold text-base shadow-[0_8px_24px_-4px_rgba(242,169,59,0.5)] active:scale-95 transition-transform"
      aria-label="Add reminder"
    >
      +
    </button>
  )
}
