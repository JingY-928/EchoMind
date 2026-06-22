import { apiFetchJson } from './api'
import { getAuthToken } from './auth'

export type TeamMatch = {
  groupId: string
  teammateName: string
  teammateAvatarUrl: string
}

export async function createTeamMatch() {
  const token = getAuthToken()

  if (!token) {
    throw new Error('Log in before matching with a teammate.')
  }

  return apiFetchJson<TeamMatch>('/api/public/team-match', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
}
