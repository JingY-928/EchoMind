type QuickActionsProps = {
  disabled?: boolean
  onAskTarot: () => void
  onDrawTarot: () => void
  onDrawThreeCards: () => void
  onSendPrompt: (text: string) => void
}

const promptActions = [
  { label: 'Stay with me', text: 'Stay with me for a moment.' },
  { label: 'I feel tired', text: 'I feel tired today.' },
  { label: 'Calm me down', text: 'Can you help me calm down?' },
]

export function QuickActions({
  disabled = false,
  onAskTarot,
  onDrawTarot,
  onDrawThreeCards,
  onSendPrompt,
}: QuickActionsProps) {
  return (
    <div className="-mx-1 overflow-x-auto pb-2">
      <div className="flex min-w-max gap-2 px-1">
        <ActionChip disabled={disabled} label="Draw Tarot" onClick={onDrawTarot} />
        <ActionChip disabled={disabled} label="Ask Tarot" onClick={onAskTarot} />
        <ActionChip disabled={disabled} label="3-card spread" onClick={onDrawThreeCards} />
        {promptActions.map((action) => (
          <ActionChip
            disabled={disabled}
            key={action.label}
            label={action.label}
            onClick={() => onSendPrompt(action.text)}
          />
        ))}
      </div>
    </div>
  )
}

function ActionChip({ disabled, label, onClick }: { disabled?: boolean; label: string; onClick: () => void }) {
  return (
    <button
      className="rounded-full border border-[#3c3228]/[0.08] bg-[#fbf8f3]/94 px-4 py-2 text-xs font-black text-[#2a2e35] shadow-[0_8px_18px_rgba(34,37,46,.06)] transition hover:bg-[#efe8df] disabled:cursor-not-allowed disabled:opacity-50"
      disabled={disabled}
      onClick={onClick}
      type="button"
    >
      {label}
    </button>
  )
}
