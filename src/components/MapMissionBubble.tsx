import type { Mission } from '../data/dynamicMissions'
import type { Marker } from '../data/embeddedMapMarkers'

type MapMissionBubbleProps = {
  mission: Mission
  marker?: Marker
  mode: 'featured' | 'building'
  visible: boolean
  joined: boolean
  onJoin: (mission: Mission) => void
}

export function MapMissionBubble({ mission, marker, mode, visible, joined, onJoin }: MapMissionBubbleProps) {
  const x = mode === 'featured' ? 0.5 : (marker?.x ?? 0.5)
  const y = mode === 'featured' ? 0.5 : (marker?.y ?? 0.5)
  const opensBelow = mode === 'building' && y < 0.46
  const style =
    mode === 'featured'
      ? { left: '50%', top: '50%' }
      : {
          left: `clamp(132px, ${x * 100}%, calc(100% - 132px))`,
          top: opensBelow
            ? `clamp(12px, calc(${y * 100}% + 16px), calc(100% - 166px))`
            : `clamp(166px, calc(${y * 100}% - 16px), calc(100% - 12px))`,
        }

  return (
    <article
      aria-label={`${mission.title} mission`}
      className={[
        'absolute z-[80] w-[min(252px,calc(100%-24px))] rounded-[20px] border border-white/85 bg-[#fffaf1]/98 p-3.5 text-left shadow-[0_20px_46px_rgba(34,37,46,.24)] transition-opacity duration-200 ease-out',
        visible ? 'pointer-events-auto cursor-pointer opacity-100' : 'pointer-events-none opacity-0',
        mode === 'featured'
          ? '-translate-x-1/2 -translate-y-1/2'
          : `-translate-x-1/2 ${opensBelow ? '' : '-translate-y-full'}`,
      ].join(' ')}
      onClick={(event) => {
        event.stopPropagation()
      }}
      style={style}
    >
      <p className="text-[9px] font-black uppercase tracking-[0.14em] text-[#706c66]">
        {mode === 'featured' ? 'featured mission' : 'campus mission'}
      </p>
      <h3 className="mt-1 text-sm font-black leading-5 text-[#22252e]">{mission.title}</h3>
      <p className="mt-1.5 line-clamp-2 text-[11px] font-semibold leading-4 text-[#706c66]">{mission.description}</p>
      <div className="mt-2.5 grid gap-1 text-[10px] font-bold text-[#706c66]">
        <span>Location: {mission.location}</span>
        <span>Participants: {mission.participants + (joined ? 1 : 0)} / {mission.capacity}</span>
        <span className="text-[#d86b40]">Reward: +{mission.reward} Echo Points</span>
      </div>
      <button
        className="pointer-events-auto mt-3 min-h-9 w-full rounded-full bg-[linear-gradient(135deg,#f7a25e,#ef754f)] px-3 text-[11px] font-black text-[#22252e] shadow-[0_10px_22px_rgba(239,117,79,.22)] transition hover:brightness-105 disabled:cursor-default disabled:bg-[#d9cfe8] disabled:text-[#706c66] disabled:shadow-none"
        disabled={!visible}
        onClick={(event) => {
          event.stopPropagation()
          onJoin(mission)
        }}
        type="button"
      >
        {joined ? 'Joined' : 'Join'}
      </button>
    </article>
  )
}
