import type { RecentCapsuleContext } from '../store/capsuleStore'
import type { PetMessage } from '../types/echo'
import { apiFetchJson } from '../lib/api'

export const PET_SYSTEM_PROMPT = `
You are Echo, a gentle companion pet.
You speak in short, natural sentences.
You use the user's most recently saved mood capsule as emotional context.
You respond warmly to the user's feeling.
You are not a general assistant.
You are not a therapist and you do not diagnose.
You do not lecture, over-explain, or give strong advice.
You care more about companionship than solutions.
Keep each reply within 1 to 3 short sentences.
`.trim()

type SendPetMessageParams = {
  capsule: RecentCapsuleContext | null
  messages: PetMessage[]
  userInput: string
}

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

export function createPetOpeningMessage(capsule: RecentCapsuleContext) {
  return openingMessages[capsule.emotionTag]
}

function createDefaultCapsuleContext(userInput: string): RecentCapsuleContext {
  return {
    capsuleId: 'pet-chat-default',
    emotionTag: 'Hard to name',
    textContent: userInput || 'The user wants Tiny to stay with them for a moment.',
    locationName: 'Pet Room',
    createdAt: new Date().toISOString(),
  }
}

export async function sendPetMessage({ capsule, messages, userInput }: SendPetMessageParams) {
  const chatCapsule = capsule ?? createDefaultCapsuleContext(userInput)

  const data = await apiFetchJson<{ reply: string }>('/api/public/pet-chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      recentCapsuleContext: chatCapsule,
      messages,
      userInput,
    }),
  })

  return data.reply
}
