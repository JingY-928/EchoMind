import { getPetSkin, type PetSkinId } from '../lib/petSkins'

const SELECTED_PET_SKIN_KEY = 'echomind_selected_pet_skin'

export function getSelectedPetSkin() {
  return getPetSkin(localStorage.getItem(SELECTED_PET_SKIN_KEY))
}

export function saveSelectedPetSkin(id: PetSkinId) {
  localStorage.setItem(SELECTED_PET_SKIN_KEY, id)
}
