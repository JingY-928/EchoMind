import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PageCard } from '../components/PageCard'
import { ToyPet } from '../components/ToyPet'
import { usePetChat } from '../hooks/usePetChat'
import type { ChatTarotCard, PetMessage } from '../types/echo'

export function PetChatPage() {
  const navigate = useNavigate()
  const [input, setInput] = useState('')
  const {
    recentCapsuleContext,
    petMessages,
    isPetLoading,
    petLoadingLabel,
    petError,
    contextLabel,
    askTarot,
    drawTarot,
    sendUserMessage,
  } = usePetChat()

  function handleSend(text: string) {
    sendUserMessage(text)
    setInput('')
  }

  function handleAskTarot() {
    askTarot(input)
    setInput('')
  }

  function handleDrawTarot() {
    drawTarot()
  }

  return (
    <div className="flex min-h-[calc(100vh-180px)] flex-col gap-4">
      <section className="relative overflow-hidden rounded-[32px] bg-[#8db9b0] px-5 py-7 text-center shadow-[0_24px_70px_rgba(34,37,46,.13)]">
        <div className="mx-auto flex max-w-sm flex-col items-center">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-[#22252e]/64">
            pet room
          </p>
          <h2 className="brand-display mt-2 text-5xl font-black leading-none text-[#22252e]">
            Echo is here.
          </h2>
          <button
            aria-label="Open Tiny Closet"
            className="mt-5 rounded-[32px] p-2 transition hover:scale-[1.02] focus:outline-none focus:ring-4 focus:ring-[#fffaf1]/70"
            onClick={() => navigate('/pet/closet')}
            type="button"
          >
            <ToyPet size="lg" />
          </button>
          <p className="mt-4 max-w-[280px] text-sm font-bold leading-6 text-[#3f4249]">
            {contextLabel || 'Create a capsule first, then Echo can sit with that feeling.'}
          </p>
        </div>
      </section>

      {recentCapsuleContext ? (
        <div className="rounded-[24px] bg-[#fffaf1]/80 px-4 py-3 text-sm font-black text-[#22252e] shadow-sm">
          {recentCapsuleContext.emotionTag} / {recentCapsuleContext.locationName}
        </div>
      ) : null}

      <PageCard className="flex flex-1 flex-col bg-[#fffaf1]/78">
        <div className="max-h-[34vh] flex-1 space-y-3 overflow-y-auto pr-1">
          {petMessages.map((message) => <PetChatMessageBubble key={message.id} message={message} />)}
          {isPetLoading ? (
            <div className="mr-auto max-w-[82%] rounded-[26px] rounded-bl-lg bg-[#f1eee7] px-4 py-3 text-sm font-semibold leading-6 text-[#3f4249] shadow-sm">
              {petLoadingLabel}
            </div>
          ) : null}
        </div>

        <textarea
          className="min-h-24 w-full resize-none rounded-[24px] border border-[#22252e]/10 bg-[#f1eee7] p-4 text-sm font-semibold text-[#22252e] outline-none placeholder:text-[#706c66]"
          disabled={isPetLoading}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Place your words here..."
          value={input}
        />
        {petError ? (
          <p className="mt-3 rounded-[20px] bg-[#f28a5d]/20 px-4 py-3 text-sm font-bold text-[#22252e]">
            {petError}
          </p>
        ) : null}
        <div className="mt-3 grid grid-cols-2 gap-3">
          <button
            className="soft-button bg-[#e8bc52] px-3 text-sm"
            disabled={isPetLoading}
            onClick={handleDrawTarot}
            type="button"
          >
            Draw Tarot
          </button>
          <button
            className="soft-button bg-[#d9cfe8] px-3 text-sm"
            disabled={isPetLoading}
            onClick={handleAskTarot}
            type="button"
          >
            Ask Tarot
          </button>
          <button
            className="soft-button col-span-2 bg-[#22252e] px-3 text-sm text-[#fffaf1]"
            disabled={isPetLoading}
            onClick={() => handleSend(input)}
            type="button"
          >
            {isPetLoading ? 'Echo is replying...' : 'Send to Echo'}
          </button>
        </div>
      </PageCard>
    </div>
  )
}

function PetChatMessageBubble({ message }: { message: PetMessage }) {
  const isUser = message.role === 'user'
  const isTarotDraw = message.kind === 'tarot_draw' && message.tarotCards?.length

  return (
    <div
      className={[
        'max-w-[88%] rounded-[26px] px-4 py-3 text-sm font-semibold leading-6 shadow-sm',
        isUser
          ? 'ml-auto rounded-br-lg bg-[#d9cfe8] text-[#22252e]'
          : 'mr-auto rounded-bl-lg bg-[#f1eee7] text-[#3f4249]',
        isTarotDraw ? 'w-full bg-[#fffaf1] px-3 py-3' : 'whitespace-pre-line',
      ].join(' ')}
    >
      {isTarotDraw ? (
        <TarotDrawBubble cards={message.tarotCards ?? []} summary={message.text} />
      ) : (
        message.text
      )}
    </div>
  )
}

function TarotDrawBubble({ cards, summary }: { cards: ChatTarotCard[]; summary: string }) {
  return (
    <div className="space-y-3">
      <p className="text-xs font-black uppercase tracking-[0.14em] text-[#706c66]">tarot draw</p>
      <p className="text-sm font-black leading-6 text-[#22252e]">{summary}</p>
      <div className="grid gap-3">
        {cards.map((card) => <TarotDrawCard key={`${card.position ?? 'single'}-${card.name}`} card={card} />)}
      </div>
    </div>
  )
}

function TarotDrawCard({ card }: { card: ChatTarotCard }) {
  return (
    <article className="overflow-hidden rounded-[22px] bg-[#f1eee7] p-3 shadow-sm">
      <div className="grid grid-cols-[74px_1fr] gap-3">
        <div className="flex aspect-[3/4] items-center justify-center overflow-hidden rounded-[16px] bg-[#fffaf1]">
          {card.image ? (
            <img alt={`${card.name} tarot card`} className="h-full w-full object-cover" draggable={false} src={card.image} />
          ) : (
            <span className="text-xs font-black uppercase tracking-[0.12em] text-[#706c66]">tarot</span>
          )}
        </div>
        <div className="min-w-0">
          {card.position ? (
            <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[#f28a5d]">{card.position}</p>
          ) : null}
          <h3 className="brand-display text-2xl font-black leading-none text-[#22252e]">{card.name}</h3>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {card.keywords.map((keyword) => (
              <span className="rounded-full bg-[#d9cfe8] px-2 py-1 text-[10px] font-black text-[#22252e]" key={keyword}>
                {keyword}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-3 space-y-2">
        <div className="rounded-[16px] bg-[#fffaf1]/78 px-3 py-2">
          <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[#706c66]">meaning</p>
          <p className="mt-1 text-xs font-bold leading-5 text-[#3f4249]">{card.meaning}</p>
        </div>
        <div className="rounded-[16px] bg-[#f4dfcf]/78 px-3 py-2">
          <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[#706c66]">emotional guidance</p>
          <p className="mt-1 text-xs font-bold leading-5 text-[#3f4249]">{card.guidance}</p>
        </div>
      </div>
    </article>
  )
}
