import { useCallback, useEffect, useRef, useState } from 'react'
import type { Mission } from '../data/dynamicMissions'
import { joinTask, listJoinedTasks } from '../lib/campusTasksApi'
import { awardEchoPointsForTask } from '../lib/tinySkinStore'
import { getFeaturedMission, getMissionsForBuilding } from '../services/missionService'

export function useMissions() {
  const [selectedMission, setSelectedMission] = useState<Mission | null>(null)
  const [missionMode, setMissionMode] = useState<'featured' | 'building'>('featured')
  const [isBubbleVisible, setIsBubbleVisible] = useState(false)
  const [featuredLoaded, setFeaturedLoaded] = useState(false)
  const [joinedMissionIds, setJoinedMissionIds] = useState(() => new Set(listJoinedTasks().map((task) => task.id)))
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const selectedMissionRef = useRef<Mission | null>(null)
  const bubbleVisibleRef = useRef(false)

  function clearCloseTimer() {
    if (!closeTimerRef.current) return
    clearTimeout(closeTimerRef.current)
    closeTimerRef.current = null
  }

  useEffect(() => () => clearCloseTimer(), [])

  function setCurrentMission(mission: Mission | null) {
    selectedMissionRef.current = mission
    setSelectedMission(mission)
  }

  function setBubbleVisibility(visible: boolean) {
    bubbleVisibleRef.current = visible
    setIsBubbleVisible(visible)
  }

  const loadFeaturedMission = useCallback(async () => {
    if (featuredLoaded) return
    const mission = await getFeaturedMission()
    clearCloseTimer()
    setCurrentMission(mission)
    setMissionMode('featured')
    setBubbleVisibility(true)
    setFeaturedLoaded(true)
  }, [featuredLoaded])

  useEffect(() => {
    void loadFeaturedMission()
  }, [loadFeaturedMission])

  const selectBuildingMission = useCallback(async (buildingId: string) => {
    const missions = await getMissionsForBuilding(buildingId)
    if (!missions[0]) return
    clearCloseTimer()
    setCurrentMission(missions[0])
    setMissionMode('building')
    setBubbleVisibility(true)
  }, [])

  const closeMissionBubble = useCallback(() => {
    if (!selectedMissionRef.current || !bubbleVisibleRef.current) return
    setBubbleVisibility(false)
    clearCloseTimer()
    closeTimerRef.current = setTimeout(() => {
      setCurrentMission(null)
      closeTimerRef.current = null
    }, 180)
  }, [])

  const handleMissionMarkerClick = useCallback(async (buildingId: string) => {
    if (selectedMissionRef.current && bubbleVisibleRef.current) {
      closeMissionBubble()
      return
    }
    await selectBuildingMission(buildingId)
  }, [closeMissionBubble, selectBuildingMission])

  const joinMission = useCallback(async (missionId: string) => {
    if (joinedMissionIds.has(missionId)) return
    const mission = selectedMissionRef.current
    await joinTask(missionId)
    if (mission?.id === missionId) {
      awardEchoPointsForTask(mission.id, mission.reward)
    }
    setJoinedMissionIds((currentIds) => new Set([...currentIds, missionId]))
  }, [joinedMissionIds])

  return {
    selectedMission,
    missionMode,
    isBubbleVisible,
    joinedMissionIds,
    joinMission,
    loadFeaturedMission,
    handleMissionMarkerClick,
  }
}
