export type EmotionTag =
  | 'Anxious'
  | 'Sad'
  | 'Stressed'
  | 'Homesick'
  | 'Calm'
  | 'Happy'
  | 'Regretful'
  | 'Hard to name'

export type CampusLocation = {
  id: string
  name: string
  x: number
  y: number
  hint: string
}

export type EmotionTemplate = {
  emotion: EmotionTag
  title: string
  body: string
  petReply: string
  accent: string
}

export type VoiceCapsule = {
  id: string
  locationId: string
  emotion: EmotionTag
  duration: string
  createdAt: string
  note: string
}

export type ChatTarotCard = {
  name: string
  keywords: string[]
  meaning: string
  guidance: string
  image?: string
  position?: 'Past' | 'Present' | 'Future'
}

export type PetMessage = {
  id: string
  role: 'user' | 'pet'
  text: string
  kind?: 'text' | 'tarot_draw'
  tarotCards?: ChatTarotCard[]
}
