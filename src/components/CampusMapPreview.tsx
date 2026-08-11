import { useMemo, type MouseEvent } from 'react'
import { EchoMapMarker } from './EchoMapMarker'
import { MapMissionBubble } from './MapMissionBubble'
import { embeddedMapMarkers } from '../data/embeddedMapMarkers'
import type { Mission } from '../data/dynamicMissions'
import type { SavedCapsule } from '../lib/capsulesApi'
import { getTemplate, locations } from '../lib/appData'

type CampusMapPreviewProps = {
  capsules?: SavedCapsule[]
  selectedLocationId?: string
  onSelectLocation?: (locationId: string) => void
  onMarkerClick?: (capsule: SavedCapsule) => void
  selectionEnabled?: boolean
  missionNodesEnabled?: boolean
  selectedMissionBuildingId?: string
  onMissionBuildingSelect?: (buildingId: string) => void
  mission?: Mission | null
  missionMode?: 'featured' | 'building'
  missionVisible?: boolean
  missionJoined?: boolean
  onMissionJoin?: (mission: Mission) => void
  onMapBackgroundClick?: () => void
}

function summarize(text: string) {
  return text.length <= 86 ? text : `${text.slice(0, 84)}...`
}

function resolveLocation(capsule: SavedCapsule) {
  return locations.find((item) => item.id === capsule.locationId) ?? locations.find((item) => item.name === capsule.locationName)
}

function getMarkerOffset(index: number, total: number) {
  if (total <= 1) return { x: 0, y: 0 }
  const angle = (Math.PI * 2 * index) / total - Math.PI / 2
  const ring = Math.min(1.8, 0.68 + Math.floor(index / 6) * 0.42)
  return { x: Math.cos(angle) * ring, y: Math.sin(angle) * ring }
}

export function CampusMapPreview({
  capsules = [],
  selectedLocationId,
  onSelectLocation,
  onMarkerClick,
  selectionEnabled = false,
  missionNodesEnabled = false,
  selectedMissionBuildingId,
  onMissionBuildingSelect,
  mission,
  missionMode = 'featured',
  missionVisible = true,
  missionJoined = false,
  onMissionJoin,
  onMapBackgroundClick,
}: CampusMapPreviewProps) {
  const markerEntries = useMemo(() => {
    const locationCounts = new Map<string, number>()
    const locationIndexes = new Map<string, number>()
    capsules.forEach((capsule) => {
      const key = resolveLocation(capsule)?.id ?? capsule.locationId ?? capsule.locationName
      locationCounts.set(key, (locationCounts.get(key) ?? 0) + 1)
    })
    return capsules
      .map((capsule) => {
        const location = resolveLocation(capsule)
        if (!location) return null
        const key = location.id
        const index = locationIndexes.get(key) ?? 0
        locationIndexes.set(key, index + 1)
        return { capsule, location, offset: getMarkerOffset(index, locationCounts.get(key) ?? 1) }
      })
      .filter((entry): entry is { capsule: SavedCapsule; location: (typeof locations)[number]; offset: { x: number; y: number } } => Boolean(entry))
  }, [capsules])

  function handleCapsuleMarker(event: MouseEvent<HTMLButtonElement>, capsule: SavedCapsule) {
    event.stopPropagation()
    onMarkerClick?.(capsule)
  }

  function selectMissionBuilding(event: MouseEvent<HTMLButtonElement>, buildingId: string) {
    event.stopPropagation()
    onMissionBuildingSelect?.(buildingId)
  }

  const hasOpenMissionBubble = Boolean(missionNodesEnabled && mission && missionVisible && selectedMissionBuildingId)

  return (
    <div
      className="relative aspect-[1363/1151] overflow-hidden rounded-[32px] border border-white/72 bg-[#f6f1e8] shadow-[inset_0_1px_0_rgba(255,255,255,.55)]"
      onClick={() => onMapBackgroundClick?.()}
    >
      <div className="absolute inset-0 overflow-hidden rounded-[32px]">
        <img alt="EchoMind campus map" className="h-full w-full object-cover" src="/maps/campus-map.png" />
      </div>

      {missionNodesEnabled
        ? embeddedMapMarkers.map((marker) => {
            const isSelected = selectedMissionBuildingId === marker.buildingId
            const shouldShowIdleGlow = !hasOpenMissionBubble
            const shouldShowSelectedGlow = hasOpenMissionBubble && isSelected
            return (
              <button
                aria-label={`Show mission at Building ${marker.id}`}
                className="absolute z-50 h-11 w-11 -translate-x-1/2 -translate-y-1/2 bg-transparent p-0"
                key={marker.id}
                onClick={(event) => selectMissionBuilding(event, marker.buildingId)}
                style={{ left: `${marker.x * 100}%`, top: `${marker.y * 100}%` }}
                type="button"
              >
                {shouldShowIdleGlow ? (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-1 rounded-full border border-[#8a70b5]/35 shadow-[0_0_0_4px_rgba(138,112,181,.10)] animate-pulse"
                  />
                ) : null}
                {shouldShowSelectedGlow ? (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-1 rounded-full border border-[#8a70b5]/55 shadow-[0_0_0_4px_rgba(138,112,181,.16),0_8px_18px_rgba(34,37,46,.12)]"
                  />
                ) : null}
              </button>
            )
          })
        : null}

      {missionNodesEnabled && mission ? (
        <MapMissionBubble
          joined={missionJoined}
          marker={embeddedMapMarkers.find((marker) => marker.buildingId === mission.buildingId)}
          mission={mission}
          mode={missionMode}
          onJoin={(selectedMission) => onMissionJoin?.(selectedMission)}
          visible={missionVisible}
        />
      ) : null}

      {selectionEnabled
        ? locations.map((location) => {
            const isSelected = selectedLocationId === location.id
            return (
              <button
                aria-label={`Choose ${location.name}`}
                className="group absolute -translate-x-1/2 -translate-y-1/2"
                key={location.id}
                onClick={(event) => {
                  event.stopPropagation()
                  onSelectLocation?.(location.id)
                }}
                style={{ left: `${location.x}%`, top: `${location.y}%` }}
                type="button"
              >
                <span className={['flex h-9 w-9 items-center justify-center rounded-full border-2 transition', isSelected ? 'border-[#fffaf1] bg-[#f28a5d] shadow-[0_0_0_6px_rgba(242,138,93,.25)]' : 'border-[#fffaf1] bg-[#22252e]/78 shadow-[0_10px_26px_rgba(34,37,46,.22)]'].join(' ')}>
                  <span className="h-2.5 w-2.5 rounded-full bg-[#fffaf1]" />
                </span>
              </button>
            )
          })
        : null}

      {markerEntries.map(({ capsule, location, offset }) => {
        const template = getTemplate(capsule.emotion)
        return (
          <button
            aria-label={`Open ${capsule.emotion} capsule at ${location.name}`}
            className="group absolute -translate-x-1/2 -translate-y-1/2"
            key={capsule.id}
            onClick={(event) => handleCapsuleMarker(event, capsule)}
            style={{ left: `calc(${location.x}% + ${offset.x}%)`, top: `calc(${location.y}% + ${offset.y}%)` }}
            type="button"
          >
            <EchoMapMarker accent={template.accent} />
            <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-3 hidden w-52 -translate-x-1/2 rounded-[20px] bg-[#fffaf1]/96 p-3 text-left shadow-[0_18px_42px_rgba(34,37,46,.18)] group-hover:block group-focus-visible:block">
              <span className="block text-[11px] font-black uppercase tracking-[0.14em] text-[#706c66]">{capsule.emotion} / {location.name}</span>
              <span className="mt-1 block text-xs font-black text-[#22252e]">Voice - {capsule.audioDurationSeconds}s</span>
              <span className="mt-1 block text-xs font-semibold leading-5 text-[#3f4249]">{summarize(capsule.note)}</span>
            </span>
          </button>
        )
      })}
    </div>
  )
}
