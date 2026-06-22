export type PetSkinId =
  | 'classic'
  | 'spring-garden'
  | 'halloween-night'
  | 'graduation-day'
  | 'warm-winter'
  | 'cloud-dream'

export type PetSkin = {
  id: PetSkinId
  name: string
  displayName: string
  palette: {
    leftEar: string
    rightEar: string
    face: string
    body: string
    accent: string
    badge: string
  }
  mood: 'soft' | 'curious' | 'sleepy'
  accessory: 'none' | 'flowers' | 'pumpkin' | 'graduate' | 'christmas' | 'cloud'
  description: string
  premium: boolean
}

export const petSkins: PetSkin[] = [
  {
    id: 'classic',
    name: 'Classic Echo',
    displayName: 'Classic',
    palette: {
      leftEar: '#7FA39A',
      rightEar: '#E8B7C8',
      face: '#F28A5D',
      body: '#7B8FA8',
      accent: '#E8BC52',
      badge: '#FFFAF1',
    },
    mood: 'soft',
    accessory: 'none',
    description: 'The original tiny companion.',
    premium: false,
  },
  {
    id: 'spring-garden',
    name: 'Spring Garden',
    displayName: 'Spring',
    palette: {
      leftEar: '#AFCDBE',
      rightEar: '#E8B7C8',
      face: '#F28A5D',
      body: '#A9C7D8',
      accent: '#F4E6A6',
      badge: '#FFF9EF',
    },
    mood: 'soft',
    accessory: 'flowers',
    description: 'Soft leaves, tiny flowers, and a lighter heart.',
    premium: true,
  },
  {
    id: 'halloween-night',
    name: 'Halloween Night',
    displayName: 'Halloween',
    palette: {
      leftEar: '#7B8FA8',
      rightEar: '#D9CFE8',
      face: '#F47C52',
      body: '#22252E',
      accent: '#E8BC52',
      badge: '#FFF9EF',
    },
    mood: 'soft',
    accessory: 'pumpkin',
    description: 'A cute little Halloween costume with warm pumpkin magic.',
    premium: true,
  },
  {
    id: 'graduation-day',
    name: 'Graduation Day',
    displayName: 'Campus',
    palette: {
      leftEar: '#7FA39A',
      rightEar: '#E8B7C8',
      face: '#F28A5D',
      body: '#2F4057',
      accent: '#E8BC52',
      badge: '#F1EEE7',
    },
    mood: 'curious',
    accessory: 'graduate',
    description: 'A tiny campus keepsake with a proud little cap.',
    premium: true,
  },
  {
    id: 'warm-winter',
    name: 'Christmas Joy',
    displayName: 'Christmas',
    palette: {
      leftEar: '#7FA39A',
      rightEar: '#E8B7C8',
      face: '#F28A5D',
      body: '#7FA39A',
      accent: '#E8BC52',
      badge: '#FFF9EF',
    },
    mood: 'soft',
    accessory: 'christmas',
    description: 'A cheerful Christmas skin with a tiny hat and warm holiday sparkle.',
    premium: true,
  },
  {
    id: 'cloud-dream',
    name: 'Cloud Dream',
    displayName: 'Cloud',
    palette: {
      leftEar: '#A9C7D8',
      rightEar: '#E8B7C8',
      face: '#FFF9EF',
      body: '#D9CFE8',
      accent: '#A9C7D8',
      badge: '#F1EEE7',
    },
    mood: 'soft',
    accessory: 'cloud',
    description: 'A dreamy floating version for soft little wishes.',
    premium: true,
  },
]

export function getPetSkin(id: string | null | undefined) {
  return petSkins.find((skin) => skin.id === id) ?? petSkins[0]
}
