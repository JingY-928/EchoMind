import type {
  CampusLocation,
  EmotionTag,
  EmotionTemplate,
  PetMessage,
  VoiceCapsule,
} from '../types/echo'

export const emotionTags: EmotionTag[] = [
  'Anxious',
  'Sad',
  'Stressed',
  'Homesick',
  'Calm',
  'Happy',
  'Regretful',
  'Hard to name',
]

export const locations: CampusLocation[] = [
  { id: 'court', name: 'Court', x: 7.5, y: 55.5, hint: 'A bright corner for quick breaths, laughter, and loose thoughts.' },
  { id: 's-building', name: 'Building S', x: 22, y: 22.5, hint: 'A busy building where heavy school hours can soften into a tiny pause.' },
  { id: 'm-building', name: 'Building M', x: 38.5, y: 9.5, hint: 'Open paths, warm light, and a place to set something down for a second.' },
  { id: 'sports-ground', name: 'Sports Ground', x: 10.5, y: 80, hint: 'Wind, movement, and enough space for a feeling to stretch out.' },
  { id: 'a-building', name: 'Building A', x: 62, y: 73, hint: 'A tucked-away spot for determined days and quiet recovery.' },
  { id: 'b-building', name: 'Building B', x: 78, y: 56, hint: 'A steady corner that can hold busy thoughts without rushing them.' },
  { id: 'c-building', name: 'Building C', x: 73, y: 33.5, hint: 'Light over the water, passing footsteps, and a softer kind of focus.' },
  { id: 'd-building', name: 'Building D', x: 54.5, y: 27.5, hint: 'A curved walkway where effort and calm can stand next to each other.' },
  { id: 'e-building', name: 'Building E', x: 40.5, y: 34.5, hint: 'A gentle edge of campus for complicated little feelings.' },
  { id: 'f-building', name: 'Building F', x: 31.5, y: 70.5, hint: 'A lower loop of campus that feels close, quiet, and easy to revisit.' },
  { id: 'g-building', name: 'Building G', x: 38, y: 82, hint: 'A grounded place for the parts of the day that felt heavier than expected.' },
  { id: 'h-building', name: 'Building H', x: 58, y: 50, hint: 'A small island of campus where things can feel held instead of hurried.' },
  { id: 'j-building', name: 'Building J', x: 46.5, y: 64.5, hint: 'A round quiet point for feelings that are hard to name all at once.' },
]

export const emotionTemplates: EmotionTemplate[] = [
  {
    emotion: 'Anxious',
    title: 'Let the minute get smaller',
    body: 'You do not have to solve everything at once. Hold this tiny moment first.',
    petReply: 'I will sit with you. We can be unfinished together for a while.',
    accent: '#D9CFE8',
  },
  {
    emotion: 'Sad',
    title: 'Sadness can be held',
    body: 'This low feeling is not a flaw. It is passing through, not taking over.',
    petReply: 'I am here. Let the rain in your chest rest for a bit.',
    accent: '#A9C7D8',
  },
  {
    emotion: 'Stressed',
    title: 'Break today into tiny pieces',
    body: 'Start with the smallest step. Tomorrow can carry the rest with you.',
    petReply: 'You have been holding so much. Let me guard a little corner of it.',
    accent: '#F28A5D',
  },
  {
    emotion: 'Homesick',
    title: 'Missing home is a little lamp',
    body: 'The people, rooms, and meals you miss are still glowing somewhere inside you.',
    petReply: 'When home feels far away, we can make this moment a little warmer.',
    accent: '#E8B7C8',
  },
  {
    emotion: 'Calm',
    title: 'This moment is soft',
    body: 'There is nothing to prove right now. Being here is already enough.',
    petReply: 'I like this quiet version of you. Gentle, steady, still here.',
    accent: '#7FA39A',
  },
  {
    emotion: 'Happy',
    title: 'Keep the bright little thing',
    body: 'A small beam landed on today. It deserves to be collected.',
    petReply: 'That is lovely. I will help you keep this sparkle safe.',
    accent: '#E8BC52',
  },
  {
    emotion: 'Regretful',
    title: 'What stayed unsaid still matters',
    body: 'Some unfinished things can be placed gently into the past.',
    petReply: 'Regret does not mean failure. It means you cared for real.',
    accent: '#7B8FA8',
  },
  {
    emotion: 'Hard to name',
    title: 'No label needed yet',
    body: 'A feeling does not need to become a sentence before it is welcome.',
    petReply: 'You do not have to explain it clearly. I can stay anyway.',
    accent: '#8DB9B0',
  },
]

export const capsules: VoiceCapsule[] = [
  {
    id: 'capsule-1',
    locationId: 'library',
    emotion: 'Stressed',
    duration: '00:42',
    createdAt: 'Today 20:18',
    note: 'Studied late and wanted to put this heavy breath somewhere gentle.',
  },
  {
    id: 'capsule-2',
    locationId: 'lake',
    emotion: 'Calm',
    duration: '01:05',
    createdAt: 'Yesterday 18:40',
    note: 'The lakeside wind was slow. My thoughts finally loosened a little.',
  },
  {
    id: 'capsule-3',
    locationId: 'dorm',
    emotion: 'Homesick',
    duration: '00:31',
    createdAt: 'Monday 23:09',
    note: 'Before sleep, I suddenly missed the meals from home.',
  },
]

export const petMessages: PetMessage[] = [
  { id: 'pet-1', role: 'pet', text: 'I am here. Which tiny feeling should we place down first?' },
  { id: 'pet-2', role: 'user', text: 'I feel tired, but I cannot really explain it.' },
  { id: 'pet-3', role: 'pet', text: 'You do not have to explain it perfectly. Come closer to the quiet. I will help you sort it slowly.' },
]

export function getTemplate(emotion: EmotionTag) {
  return emotionTemplates.find((template) => template.emotion === emotion) ?? emotionTemplates[0]
}

export function getLocationName(locationId: string) {
  return locations.find((location) => location.id === locationId)?.name ?? 'Somewhere on campus'
}
