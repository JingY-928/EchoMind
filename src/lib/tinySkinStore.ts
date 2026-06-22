import {
  DEFAULT_TINY_SKIN_ID,
  LEGACY_DEFAULT_TINY_SKIN_ID,
  getTinySkinById,
  tinySkins,
  type TinySkin,
} from '../data/tinySkins'

const OWNED_SKINS_KEY = 'echomind_tiny_owned_skin_ids'
const EQUIPPED_SKIN_KEY = 'echomind_tiny_equipped_skin_id'
const ECHO_POINTS_KEY = 'echomind_echo_points'
const LEGACY_WARDROBE_KEY = 'echomind_tiny_wardrobe'
const REWARDED_CAMPUS_TASKS_KEY = 'echomind_rewarded_campus_task_ids'
export const TINY_SKIN_CHANGE_EVENT = 'echomind:tiny-skin-change'

export type TinySkinStatus = 'locked' | 'not_enough_points' | 'redeemable' | 'owned' | 'equipped'

export type TinySkinState = {
  echoPoints: number
  ownedSkinIds: string[]
  equippedSkinId: string
}

function parseStringArray(raw: string | null) {
  if (!raw) return []

  try {
    const parsed = JSON.parse(raw) as unknown
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : []
  } catch {
    return []
  }
}

function getLegacyEchoPoints() {
  const raw = localStorage.getItem(LEGACY_WARDROBE_KEY)
  if (!raw) return 500

  try {
    const parsed = JSON.parse(raw) as { echoPoints?: unknown }
    return typeof parsed.echoPoints === 'number' ? parsed.echoPoints : 500
  } catch {
    return 500
  }
}

function normalizeOwnedSkinIds(skinIds: string[]) {
  return Array.from(new Set([DEFAULT_TINY_SKIN_ID, ...skinIds])).filter((skinId) =>
    tinySkins.some((skin) => skin.id === skinId),
  )
}

export function getTinySkinState(): TinySkinState {
  const ownedSkinIds = normalizeOwnedSkinIds(parseStringArray(localStorage.getItem(OWNED_SKINS_KEY)))
  const savedEquippedSkinId = localStorage.getItem(EQUIPPED_SKIN_KEY)
  const ownedNonDefaultSkins = ownedSkinIds.filter((skinId) => skinId !== DEFAULT_TINY_SKIN_ID)
  const shouldMigrateLegacyDefault =
    savedEquippedSkinId === LEGACY_DEFAULT_TINY_SKIN_ID &&
    ownedNonDefaultSkins.every((skinId) => skinId === LEGACY_DEFAULT_TINY_SKIN_ID)
  const equippedSkinId =
    !shouldMigrateLegacyDefault && ownedSkinIds.includes(savedEquippedSkinId ?? '')
      ? savedEquippedSkinId!
      : DEFAULT_TINY_SKIN_ID
  const effectiveOwnedSkinIds = shouldMigrateLegacyDefault ? [DEFAULT_TINY_SKIN_ID] : ownedSkinIds
  const savedPoints = Number(localStorage.getItem(ECHO_POINTS_KEY))
  const echoPoints = Number.isFinite(savedPoints) ? savedPoints : getLegacyEchoPoints()

  return {
    echoPoints,
    ownedSkinIds: effectiveOwnedSkinIds,
    equippedSkinId,
  }
}

export function saveTinySkinState(state: TinySkinState) {
  localStorage.setItem(ECHO_POINTS_KEY, String(state.echoPoints))
  localStorage.setItem(OWNED_SKINS_KEY, JSON.stringify(normalizeOwnedSkinIds(state.ownedSkinIds)))
  localStorage.setItem(EQUIPPED_SKIN_KEY, state.equippedSkinId)
  window.dispatchEvent(new CustomEvent(TINY_SKIN_CHANGE_EVENT, { detail: state }))
}

export function addEchoPoints(points: number) {
  const reward = Math.max(0, Math.round(points))
  if (!reward) return getTinySkinState()

  const currentState = getTinySkinState()
  const nextState: TinySkinState = {
    ...currentState,
    echoPoints: currentState.echoPoints + reward,
  }
  saveTinySkinState(nextState)
  return nextState
}

export function awardEchoPointsForTask(taskId: string, points: number) {
  const reward = Math.max(0, Math.round(points))
  const rewardedTaskIds = new Set(parseStringArray(localStorage.getItem(REWARDED_CAMPUS_TASKS_KEY)))

  if (!reward || rewardedTaskIds.has(taskId)) {
    return { awarded: false, state: getTinySkinState() }
  }

  const currentState = getTinySkinState()
  const nextState: TinySkinState = {
    ...currentState,
    echoPoints: currentState.echoPoints + reward,
  }

  rewardedTaskIds.add(taskId)
  localStorage.setItem(REWARDED_CAMPUS_TASKS_KEY, JSON.stringify([...rewardedTaskIds]))
  saveTinySkinState(nextState)
  return { awarded: true, state: nextState }
}

export function getEquippedTinySkin(state = getTinySkinState()) {
  return getTinySkinById(state.equippedSkinId)
}

export function getTinySkinStatus(skin: TinySkin, state: TinySkinState): TinySkinStatus {
  if (state.equippedSkinId === skin.id) return 'equipped'
  if (state.ownedSkinIds.includes(skin.id)) return 'owned'
  if (state.echoPoints < skin.price) return 'not_enough_points'
  return 'redeemable'
}

export function redeemTinySkin(skinId: string, state: TinySkinState) {
  const skin = getTinySkinById(skinId)
  const status = getTinySkinStatus(skin, state)
  if (status !== 'redeemable') return state

  const nextState: TinySkinState = {
    ...state,
    echoPoints: state.echoPoints - skin.price,
    ownedSkinIds: normalizeOwnedSkinIds([...state.ownedSkinIds, skin.id]),
  }
  saveTinySkinState(nextState)
  return nextState
}

export function equipTinySkin(skinId: string, state: TinySkinState) {
  const skin = getTinySkinById(skinId)
  if (!state.ownedSkinIds.includes(skin.id)) return state

  const nextState: TinySkinState = {
    ...state,
    equippedSkinId: skin.id,
  }
  saveTinySkinState(nextState)
  return nextState
}
