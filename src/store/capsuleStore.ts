import type { EmotionTag } from '../types/echo'
import type { SavedCapsule } from '../lib/capsulesApi'

const RECENT_CONTEXT_KEY = 'echomind_recent_capsule_context'
export const RECENT_CAPSULE_UPDATED_EVENT = 'echomind:recent-capsule-updated'

export type RecentCapsuleContext = {
  capsuleId: string
  emotionTag: EmotionTag
  textContent: string
  locationName: string
  createdAt: string
}

export function toRecentCapsuleContext(capsule: SavedCapsule): RecentCapsuleContext {
  return {
    capsuleId: capsule.id,
    emotionTag: capsule.emotion,
    textContent: capsule.note,
    locationName: capsule.locationName,
    createdAt: capsule.createdAt,
  }
}

export function saveRecentCapsuleContext(capsule: SavedCapsule) {
  const context = toRecentCapsuleContext(capsule)
  localStorage.setItem(RECENT_CONTEXT_KEY, JSON.stringify(context))
  window.dispatchEvent(new CustomEvent(RECENT_CAPSULE_UPDATED_EVENT, { detail: context }))
}

export function getRecentCapsuleContext() {
  const raw = localStorage.getItem(RECENT_CONTEXT_KEY)
  if (!raw) return null

  try {
    return JSON.parse(raw) as RecentCapsuleContext
  } catch {
    return null
  }
}
