import { useCallback, useEffect, useMemo, useState } from 'react'
import { createPetOpeningMessage, sendPetMessage } from '../services/petChatService'
import {
  createTarotChatReply,
  createTarotDrawCards,
  createTarotDrawSummary,
  getTarotSpreadFromInput,
  isTarotDrawRequest,
  isTarotRequest,
  type TarotSpread,
} from '../services/tarotService'
import { getRecentCapsuleContext, saveRecentCapsuleContext, type RecentCapsuleContext } from '../store/capsuleStore'
import type { PetMessage } from '../types/echo'
import { getLatestCapsuleId, listCapsules } from '../lib/capsulesApi'
import { ApiError } from '../lib/api'

const DEFAULT_HISTORY_KEY = 'echomind_pet_messages_default'

function getHistoryKey(capsule: RecentCapsuleContext | null) {
  return capsule ? `echomind_pet_messages_${capsule.capsuleId}` : DEFAULT_HISTORY_KEY
}

function loadMessages(capsule: RecentCapsuleContext | null) {
  const raw = localStorage.getItem(getHistoryKey(capsule))
  if (!raw) return null

  try {
    return JSON.parse(raw) as PetMessage[]
  } catch {
    return null
  }
}

function saveMessages(capsule: RecentCapsuleContext | null, messages: PetMessage[]) {
  localStorage.setItem(getHistoryKey(capsule), JSON.stringify(messages))
}

export function usePetChat() {
  const [recentCapsuleContext, setRecentCapsuleContext] = useState<RecentCapsuleContext | null>(
    getRecentCapsuleContext,
  )
  const [petMessages, setPetMessages] = useState<PetMessage[]>([])
  const [isPetLoading, setIsPetLoading] = useState(false)
  const [petLoadingLabel, setPetLoadingLabel] = useState('Echo is listening...')
  const [petError, setPetError] = useState('')

  useEffect(() => {
    async function hydrateContext() {
      if (getRecentCapsuleContext()) return

      const capsules = await listCapsules().catch(() => [])
      const latestId = getLatestCapsuleId()
      const latestCapsule = capsules.find((capsule) => capsule.id === latestId) ?? capsules[0]

      if (latestCapsule) {
        saveRecentCapsuleContext(latestCapsule)
        setRecentCapsuleContext(getRecentCapsuleContext())
      }
    }

    hydrateContext()
  }, [])

  useEffect(() => {
    const savedMessages = loadMessages(recentCapsuleContext)
    if (savedMessages?.length) {
      setPetMessages(savedMessages)
      return
    }

    if (!recentCapsuleContext) {
      const defaultMessages: PetMessage[] = [
        {
          id: 'pet-empty',
          role: 'pet',
          text: 'Make a mood capsule first, then I can stay with that feeling here.',
        },
      ]
      setPetMessages(defaultMessages)
      saveMessages(null, defaultMessages)
      return
    }

    const openingMessages: PetMessage[] = [
      {
        id: `opening-${recentCapsuleContext.capsuleId}`,
        role: 'pet',
        text: createPetOpeningMessage(recentCapsuleContext),
      },
    ]
    setPetMessages(openingMessages)
    saveMessages(recentCapsuleContext, openingMessages)
  }, [recentCapsuleContext])

  const contextLabel = useMemo(() => {
    if (!recentCapsuleContext) return ''
    return `Talking about your ${recentCapsuleContext.emotionTag.toLowerCase()} capsule from ${recentCapsuleContext.locationName}`
  }, [recentCapsuleContext])

  const sendUserMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim()
      if (!trimmed || isPetLoading) return

      const userMessage: PetMessage = { id: crypto.randomUUID(), role: 'user', text: trimmed }
      const nextMessages = [...petMessages, userMessage]
      setPetMessages(nextMessages)
      saveMessages(recentCapsuleContext, nextMessages)
      setPetLoadingLabel(isTarotDrawRequest(trimmed) ? 'Echo is shuffling the deck...' : 'Echo is listening...')
      setIsPetLoading(true)
      setPetError('')

      try {
        if (isTarotDrawRequest(trimmed)) {
          const spread = getTarotSpreadFromInput(trimmed)
          const tarotCards = createTarotDrawCards(recentCapsuleContext, spread)
          const replyMessage: PetMessage = {
            id: crypto.randomUUID(),
            role: 'pet',
            kind: 'tarot_draw',
            text: createTarotDrawSummary(tarotCards, spread),
            tarotCards,
          }
          const finalMessages = [...nextMessages, replyMessage]
          setPetMessages(finalMessages)
          saveMessages(recentCapsuleContext, finalMessages)
          return
        }

        const reply = isTarotRequest(trimmed)
          ? await createTarotChatReply({
              capsule: recentCapsuleContext,
              userInput: trimmed,
            })
          : await sendPetMessage({
              capsule: recentCapsuleContext,
              messages: nextMessages,
              userInput: trimmed,
            })
        const replyMessage: PetMessage = { id: crypto.randomUUID(), role: 'pet', text: reply }
        const finalMessages = [...nextMessages, replyMessage]
        setPetMessages(finalMessages)
        saveMessages(recentCapsuleContext, finalMessages)
      } catch (error) {
        if (error instanceof ApiError) {
          setPetError(`Echo could not answer: ${error.message}`)
        } else if (error instanceof Error) {
          setPetError(`Echo could not answer: ${error.message}`)
        } else {
          setPetError('Echo could not answer right now. Please try again softly.')
        }
      } finally {
        setIsPetLoading(false)
      }
    },
    [isPetLoading, petMessages, recentCapsuleContext],
  )

  const drawTarot = useCallback(
    async (spread: TarotSpread = 'single') => {
      if (isPetLoading) return

      const userMessage: PetMessage = {
        id: crypto.randomUUID(),
        role: 'user',
        text: spread === 'three' ? 'Draw Tarot: past / present / future' : 'Draw Tarot',
      }
      const nextMessages = [...petMessages, userMessage]
      setPetMessages(nextMessages)
      saveMessages(recentCapsuleContext, nextMessages)
      setPetLoadingLabel('Echo is shuffling the deck...')
      setIsPetLoading(true)
      setPetError('')

      try {
        await new Promise((resolve) => window.setTimeout(resolve, 420))
        const tarotCards = createTarotDrawCards(recentCapsuleContext, spread)
        const replyMessage: PetMessage = {
          id: crypto.randomUUID(),
          role: 'pet',
          kind: 'tarot_draw',
          text: createTarotDrawSummary(tarotCards, spread),
          tarotCards,
        }
        const finalMessages = [...nextMessages, replyMessage]
        setPetMessages(finalMessages)
        saveMessages(recentCapsuleContext, finalMessages)
      } catch (error) {
        setPetError(error instanceof Error ? `Tarot could not draw a card: ${error.message}` : 'Tarot could not draw a card right now.')
      } finally {
        setIsPetLoading(false)
      }
    },
    [isPetLoading, petMessages, recentCapsuleContext],
  )

  const askTarot = useCallback(
    async (question?: string) => {
      const trimmed = question?.trim() ?? ''
      if (isPetLoading) return

      const userMessage: PetMessage = {
        id: crypto.randomUUID(),
        role: 'user',
        text: trimmed ? `Ask Tarot: ${trimmed}` : 'Ask Tarot',
      }
      const nextMessages = [...petMessages, userMessage]
      setPetMessages(nextMessages)
      saveMessages(recentCapsuleContext, nextMessages)
      setPetLoadingLabel('Echo is reading the card...')
      setIsPetLoading(true)
      setPetError('')

      try {
        const reply = await createTarotChatReply({
          capsule: recentCapsuleContext,
          userInput: trimmed || 'Ask Tarot',
        })
        const replyMessage: PetMessage = { id: crypto.randomUUID(), role: 'pet', text: reply }
        const finalMessages = [...nextMessages, replyMessage]
        setPetMessages(finalMessages)
        saveMessages(recentCapsuleContext, finalMessages)
      } catch (error) {
        setPetError(error instanceof Error ? `Tarot could not answer: ${error.message}` : 'Tarot could not answer right now.')
      } finally {
        setIsPetLoading(false)
      }
    },
    [isPetLoading, petMessages, recentCapsuleContext],
  )

  return {
    recentCapsuleContext,
    petMessages,
    isPetLoading,
    petLoadingLabel,
    petError,
    contextLabel,
    askTarot,
    drawTarot,
    sendUserMessage,
  }
}
