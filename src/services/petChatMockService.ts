import type { RecentCapsuleContext } from '../store/capsuleStore'
import type { PetMessage } from '../types/echo'

const openingMessages = {
  Anxious: 'I can feel the little worry you set down. We can stay with it slowly.',
  Sad: 'I saw the sadness in your capsule. I am here, close by, without rushing you.',
  Stressed: 'I can see you just set down something heavy. We can take this slowly.',
  Homesick: 'I saw you left a homesick capsule. Do you want to tell me what you miss most today?',
  Calm: 'This calm feels precious. I would like to stay in it with you for a little while.',
  Happy: 'I can feel a little light in your capsule. Want to tell me what made today feel good?',
  Regretful: 'I noticed something tender in your capsule. We can hold the unfinished part gently.',
  'Hard to name': 'I saw that this feeling was hard to name. You do not have to explain it perfectly.',
} as const

export function createMockOpeningMessage(capsule: RecentCapsuleContext) {
  return openingMessages[capsule.emotionTag]
}

export async function sendMockPetMessage(
  capsule: RecentCapsuleContext | null,
  messages: PetMessage[],
  userInput: string,
) {
  await new Promise((resolve) => window.setTimeout(resolve, 450))

  if (!capsule) {
    return 'I am here with you. Make a capsule when you are ready, and I will keep it company.'
  }

  const lowerInput = userInput.toLowerCase()
  const lastPetMessage = [...messages].reverse().find((message) => message.role === 'pet')?.text

  if (lowerInput.includes('miss') || lowerInput.includes('home')) {
    return 'That missing-place feeling can be so soft and sharp. I can sit beside it with you.'
  }

  if (lowerInput.includes('tired') || lowerInput.includes('heavy')) {
    return 'That sounds like a lot to carry. For now, you can put a small piece of it down here.'
  }

  if (lowerInput.includes('happy') || lowerInput.includes('good')) {
    return 'I like this little bright part. Let us keep it warm for a moment.'
  }

  if (lastPetMessage && lowerInput.length < 16) {
    return 'You do not need many words. I understand enough to stay.'
  }

  return `I am listening to this ${capsule.emotionTag.toLowerCase()} feeling from ${capsule.locationName}. We can keep it small and gentle.`
}
