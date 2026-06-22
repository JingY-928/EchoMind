import type { EmotionTag } from '../types/echo'
import { apiFetchJson } from './api'
import { getVisitorId } from './visitor'
import { saveRecentCapsuleContext } from '../store/capsuleStore'

export type SavedCapsule = {
  id: string
  visitorId: string
  locationId: string
  locationName: string
  emotion: EmotionTag
  note: string
  isPublic: boolean
  publicAudioUrl?: string | null
  audioDurationSeconds: number
  cardTitle: string
  cardBody: string
  petReply: string
  createdAt: string
}

export type CapsuleDraft = {
  note: string
  audioDurationSeconds: number
  audioMimeType?: string
  audioSizeBytes?: number
  hasLocalAudio: boolean
  isPublic?: boolean
  emotion?: EmotionTag
  locationId?: string
}

const DRAFT_KEY = 'echomind_capsule_draft'
const LATEST_KEY = 'echomind_latest_capsule_id'

export const defaultDraft: CapsuleDraft = {
  note: 'I recorded a tiny feeling and placed it here.',
  audioDurationSeconds: 0,
  hasLocalAudio: false,
  isPublic: false,
}

export function getDraft(): CapsuleDraft {
  const raw = localStorage.getItem(DRAFT_KEY)
  if (!raw) return defaultDraft

  try {
    return { ...defaultDraft, ...JSON.parse(raw) }
  } catch {
    return defaultDraft
  }
}

export function saveDraft(draft: Partial<CapsuleDraft>) {
  localStorage.setItem(DRAFT_KEY, JSON.stringify({ ...getDraft(), ...draft }))
}

export function hasRecordingDraft() {
  const draft = getDraft()
  return draft.hasLocalAudio && draft.audioDurationSeconds >= 2
}

export function hasEmotionDraft() {
  return hasRecordingDraft() && Boolean(getDraft().emotion)
}

export function clearDraft() {
  localStorage.removeItem(DRAFT_KEY)
}

export function setLatestCapsuleId(id: string) {
  localStorage.setItem(LATEST_KEY, id)
}

export function getLatestCapsuleId() {
  return localStorage.getItem(LATEST_KEY)
}

export async function listCapsules() {
  const visitorId = getVisitorId()
  const data = await apiFetchJson<{ capsules: SavedCapsule[] }>(
    `/api/public/capsules?visitorId=${encodeURIComponent(visitorId)}`,
  )
  return data.capsules
}

export async function listPublicCapsules() {
  const data = await apiFetchJson<{ capsules: SavedCapsule[] }>('/api/public/capsules/public')
  return data.capsules
}

export async function createCapsule(locationId: string) {
  const visitorId = getVisitorId()
  const draft = getDraft()
  if (!draft.emotion) throw new Error('Please pick a mood before placing your capsule.')
  saveDraft({ locationId })
  const data = await apiFetchJson<{ capsule: SavedCapsule }>('/api/public/capsules', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...draft, visitorId, locationId }),
  })

  setLatestCapsuleId(data.capsule.id)
  saveRecentCapsuleContext(data.capsule)
  return data.capsule
}

export async function uploadCapsuleAudio(capsuleId: string, blob: Blob) {
  const visitorId = getVisitorId()
  const data = await apiFetchJson<{
    uploadUrl: string
    requiredHeaders: Record<string, string>
  }>(`/api/public/capsules/${capsuleId}/public-audio-upload-url`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      visitorId,
      mimeType: blob.type || 'audio/webm',
    }),
  })

  const uploadResponse = await fetch(data.uploadUrl, {
    method: 'PUT',
    headers: data.requiredHeaders,
    body: blob,
  })

  if (!uploadResponse.ok) {
    throw new Error(`Audio upload failed with ${uploadResponse.status}.`)
  }
}

export const uploadPublicCapsuleAudio = uploadCapsuleAudio
