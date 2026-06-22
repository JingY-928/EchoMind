import { useEffect, useMemo, useState } from 'react'
import { tinySkins } from '../data/tinySkins'
import {
  equipTinySkin,
  getEquippedTinySkin,
  getTinySkinState,
  getTinySkinStatus,
  redeemTinySkin,
  TINY_SKIN_CHANGE_EVENT,
  type TinySkinState,
} from '../lib/tinySkinStore'
import { syncJoinedTaskRewards } from '../lib/taskRewardSync'

/** The single reactive source for Tiny's equipped look across the app. */
export function useTinySkin() {
  const [skinState, setSkinState] = useState<TinySkinState>(getTinySkinState)

  useEffect(() => {
    setSkinState(syncJoinedTaskRewards())
  }, [])

  useEffect(() => {
    function syncSkinState(event?: Event) {
      const customEvent = event as CustomEvent<TinySkinState> | undefined
      setSkinState(customEvent?.detail ?? getTinySkinState())
    }

    window.addEventListener(TINY_SKIN_CHANGE_EVENT, syncSkinState)
    window.addEventListener('storage', syncSkinState)
    return () => {
      window.removeEventListener(TINY_SKIN_CHANGE_EVENT, syncSkinState)
      window.removeEventListener('storage', syncSkinState)
    }
  }, [])

  const equippedSkin = useMemo(() => getEquippedTinySkin(skinState), [skinState])

  return {
    tinySkins,
    equippedSkinId: skinState.equippedSkinId,
    equippedSkin,
    ownedSkinIds: skinState.ownedSkinIds,
    echoPoints: skinState.echoPoints,
    equipSkin: (skinId: string) => setSkinState((state) => equipTinySkin(skinId, state)),
    redeemSkin: (skinId: string) => setSkinState((state) => redeemTinySkin(skinId, state)),
    isOwned: (skinId: string) => skinState.ownedSkinIds.includes(skinId),
    isEquipped: (skinId: string) => skinState.equippedSkinId === skinId,
    getStatus: (skinId: string) => getTinySkinStatus(tinySkins.find((skin) => skin.id === skinId) ?? equippedSkin, skinState),
  }
}
