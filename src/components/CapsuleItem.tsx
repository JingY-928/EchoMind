import type { SavedCapsule } from '../lib/capsulesApi'
import { getTemplate } from '../lib/mockData'

type CapsuleItemProps = {
  capsule: SavedCapsule
  onClick: (capsule: SavedCapsule) => void
}

export function CapsuleItem({ capsule, onClick }: CapsuleItemProps) {
  const template = getTemplate(capsule.emotion)

  return (
    <button
      className="toy-card block w-full bg-[#fffaf1]/82 p-4 text-left"
      onClick={() => onClick(capsule)}
      type="button"
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-black text-[#706c66]">
            {capsule.locationName} • {new Date(capsule.createdAt).toLocaleString()}
          </p>
          <h3 className="brand-display mt-1 text-2xl font-black text-[#22252e]">
            {capsule.cardTitle || template.title}
          </h3>
        </div>
        <span
          className="rounded-full px-3 py-1.5 text-sm font-black text-[#22252e]"
          style={{ background: template.accent }}
        >
          {capsule.emotion}
        </span>
      </div>
      <p className="mt-3 text-sm font-semibold leading-6 text-[#706c66]">{capsule.note}</p>
    </button>
  )
}
