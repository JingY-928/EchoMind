import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CampusMapPreview } from '../components/CampusMapPreview'
import { CapsuleDetailModal } from '../components/CapsuleDetailModal'
import { PageCard } from '../components/PageCard'
import type { Mission } from '../data/dynamicMissions'
import { useMissions } from '../hooks/useMissions'
import { listPublicCapsules, type SavedCapsule } from '../lib/capsulesApi'

export function MapPage() {
  const navigate = useNavigate()
  const [capsules, setCapsules] = useState<SavedCapsule[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedCapsule, setSelectedCapsule] = useState<SavedCapsule | null>(null)
  const { closeMissionBubble, handleMissionMarkerClick, isBubbleVisible, joinedMissionIds, joinMission, missionMode, selectedMission } = useMissions()

  useEffect(() => {
    listPublicCapsules()
      .then(setCapsules)
      .catch(() => setCapsules([]))
      .finally(() => setIsLoading(false))
  }, [])

  function handleOpenMission(mission: Mission) {
    if (joinedMissionIds.has(mission.id)) {
      navigate(`/missions/${mission.id}`)
      return
    }

    void joinMission(mission.id).then(() => navigate(`/missions/${mission.id}`))
  }

  return (
    <div className="space-y-5">
      <PageCard className="bg-[#a9c7d8]/72">
        <p className="text-sm font-black uppercase tracking-[0.18em] text-[#22252e]/60">
          emotion map
        </p>
        <h2 className="brand-display mt-2 text-5xl font-black leading-none text-[#22252e]">
          Public feeling map.
        </h2>
        <p className="mt-4 text-base font-semibold leading-8 text-[#3f4249]">
          Explore every capsule that was shared publicly. Hover for a quick note, then click to open details or play the public recording.
        </p>
      </PageCard>

      <CampusMapPreview
        capsules={capsules}
        mission={selectedMission}
        missionJoined={Boolean(selectedMission && joinedMissionIds.has(selectedMission.id))}
        missionMode={missionMode}
        missionVisible={isBubbleVisible}
        missionNodesEnabled
        onMapBackgroundClick={closeMissionBubble}
        onMarkerClick={setSelectedCapsule}
        onMissionBuildingSelect={(buildingId) => void handleMissionMarkerClick(buildingId)}
        onMissionJoin={handleOpenMission}
        selectedMissionBuildingId={isBubbleVisible ? selectedMission?.buildingId : undefined}
      />

      <PageCard className="bg-[#fffaf1]/84">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.16em] text-[#706c66]">
              saved markers
            </p>
            <h3 className="brand-display mt-1 text-3xl font-black text-[#22252e]">
              {isLoading ? 'Loading campus echoes...' : `${capsules.length} capsules on the map`}
            </h3>
          </div>
          <Link className="soft-button bg-[#f28a5d] px-5" to="/record">
            New capsule
          </Link>
        </div>
      </PageCard>

      <CapsuleDetailModal capsule={selectedCapsule} onClose={() => setSelectedCapsule(null)} />
    </div>
  )
}
