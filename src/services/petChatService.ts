import { createMockOpeningMessage, sendMockPetMessage } from './petChatMockService'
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

const provider = import.meta.env.VITE_PET_CHAT_PROVIDER ?? 'api'

export function createPetOpeningMessage(capsule: RecentCapsuleContext) {
  return createMockOpeningMessage(capsule)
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
  if (provider === 'mock') {
    return sendMockPetMessage(capsule, messages, userInput)
  }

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
