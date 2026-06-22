import { tarotCards, type TarotCard } from '../data/tarotCards'
import { analyzeTarotCard } from '../lib/tarotAnalysisApi'
import type { RecentCapsuleContext } from '../store/capsuleStore'
import type { ChatTarotCard } from '../types/echo'

const tarotTriggerPattern = /\b(tarot|fortune|guidance)\b|ask\s+tarot/i
const tarotDrawTriggerPattern = /\b(draw|pick)\b.*\b(tarot|card)\b|\b(tarot|card)\b.*\b(draw|pick)\b|3\s*cards?|three\s+cards?|past\s*\/\s*present\s*\/\s*future/i
const bareTarotPromptPattern = /^(ask\s+)?(tarot|fortune|guidance|draw\s+(a\s+)?card)$/i
const threeCardPattern = /3\s*cards?|three\s+cards?|past\s*\/\s*present\s*\/\s*future|past\s+present\s+future/i
const threeCardPositions: Array<NonNullable<ChatTarotCard['position']>> = ['Past', 'Present', 'Future']

type TarotChatReplyParams = {
  capsule: RecentCapsuleContext | null
  userInput: string
}

export type TarotSpread = 'single' | 'three'

function shuffleDeck() {
  const deck = [...tarotCards]

  for (let index = deck.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    ;[deck[index], deck[swapIndex]] = [deck[swapIndex], deck[index]]
  }

  return deck
}

function drawTarotCards(spread: TarotSpread) {
  return shuffleDeck().slice(0, spread === 'three' ? 3 : 1)
}

function createTarotQuestion(userInput: string, capsule: RecentCapsuleContext | null) {
  const trimmed = userInput.trim()

  if (trimmed && !bareTarotPromptPattern.test(trimmed)) {
    return trimmed
  }

  if (capsule) {
    return `What gentle guidance fits this ${capsule.emotionTag.toLowerCase()} feeling from ${capsule.locationName}?`
  }

  return 'What should I notice about today?'
}

function formatTarotReply(card: TarotCard, question: string, analysis: string | null) {
  const lines = [
    `Tarot drew ${card.title}.`,
    `Question: ${question}`,
    `Keywords: ${card.keywords.join(', ')}`,
    card.interpretation,
  ]

  if (analysis) {
    lines.push(`Gentle reading: ${analysis}`)
  } else {
    lines.push('Gentle reading: keep this card as a small pause. Notice the part of its message that feels easiest to hold today.')
  }

  return lines.join('\n\n')
}

function createCardGuidance(card: TarotCard, capsule: RecentCapsuleContext | null, position?: ChatTarotCard['position']) {
  const feeling = capsule ? `your ${capsule.emotionTag.toLowerCase()} feeling` : 'today\'s feeling'
  const place = capsule ? ` from ${capsule.locationName}` : ''
  const positionPrefix = position ? `${position} card: ` : ''

  return `${positionPrefix}${card.guidance} Let it point gently at ${feeling}${place} without rushing it into an answer.`
}

function toChatTarotCard(
  card: TarotCard,
  capsule: RecentCapsuleContext | null,
  position?: ChatTarotCard['position'],
): ChatTarotCard {
  return {
    name: card.title,
    keywords: card.keywords,
    meaning: card.meaning,
    guidance: createCardGuidance(card, capsule, position),
    image: card.image,
    position,
  }
}

export function getTarotSpreadFromInput(text: string): TarotSpread {
  return threeCardPattern.test(text) ? 'three' : 'single'
}

export function isTarotRequest(text: string) {
  return tarotTriggerPattern.test(text)
}

export function isTarotDrawRequest(text: string) {
  return tarotDrawTriggerPattern.test(text)
}

export async function createTarotChatReply({ capsule, userInput }: TarotChatReplyParams) {
  const question = createTarotQuestion(userInput, capsule)
  const card = drawTarotCards('single')[0]

  try {
    const analysis = await analyzeTarotCard({
      question,
      cardTitle: card.title,
      cardExplanation: card.interpretation,
    })

    return formatTarotReply(card, question, analysis)
  } catch {
    return formatTarotReply(card, question, null)
  }
}

export function createTarotDrawCards(capsule: RecentCapsuleContext | null, spread: TarotSpread = 'single') {
  return drawTarotCards(spread).map((card, index) =>
    toChatTarotCard(card, capsule, spread === 'three' ? threeCardPositions[index] : undefined),
  )
}

export function createTarotDrawSummary(cards: ChatTarotCard[], spread: TarotSpread) {
  if (spread === 'three') {
    return `Tarot drew a past / present / future spread: ${cards.map((card) => card.name).join(', ')}.`
  }

  return `Tarot drew ${cards[0]?.name ?? 'one card'}.`
}
