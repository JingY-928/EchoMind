import { buildingMissions, featuredMission, type Mission } from '../data/dynamicMissions'

/**
 * Local mission source for the first release. This boundary can later call
 * `/api/missions?buildingId=...` without changing the map components.
 */
export async function getFeaturedMission(): Promise<Mission> {
  return featuredMission
}

export async function getMissionsForBuilding(buildingId: string): Promise<Mission[]> {
  return buildingMissions[buildingId] ?? []
}

export function listAllMissions(): Mission[] {
  return Object.values(buildingMissions).flat()
}

export function getMissionById(missionId: string): Mission | null {
  return listAllMissions().find((mission) => mission.id === missionId) ?? null
}
