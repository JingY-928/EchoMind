import type { EmotionTag } from '../types/echo'
import { getTemplate } from '../lib/mockData'

type EmotionPillProps = {
  emotion: EmotionTag
  selected?: boolean
  onClick?: () => void
}

export function EmotionPill({ emotion, selected = false, onClick }: EmotionPillProps) {
  const template = getTemplate(emotion)

  return (
    <button
      className={[
        'min-h-16 rounded-[24px] border px-4 text-sm font-black shadow-sm transition',
        selected
          ? 'border-transparent text-[#22252e] shadow-lg'
          : 'border-white/70 bg-[#fffaf1]/78 text-[#706c66]',
      ].join(' ')}
      onClick={onClick}
      style={selected ? { background: template.accent } : undefined}
      type="button"
    >
      {emotion}
    </button>
  )
}
