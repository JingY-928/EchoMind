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
