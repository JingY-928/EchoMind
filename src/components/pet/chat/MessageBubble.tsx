import { TinyAvatar } from '../../TinyAvatar'
import type { ChatTarotCard, PetMessage } from '../../../types/echo'

export function MessageBubble({ message }: { message: PetMessage }) {
  const isUser = message.role === 'user'
  const isTarotDraw = message.kind === 'tarot_draw' && message.tarotCards?.length

  return (
    <div className={['flex items-end gap-2', isUser ? 'justify-end' : 'justify-start'].join(' ')}>
      {!isUser ? <TinyAvatar className="mb-1 h-9 w-9 shrink-0" imageClassName="drop-shadow-none" size="xs" /> : null}
      <div
        className={[
          'max-w-[82%] rounded-[24px] border px-4 py-3 text-sm font-semibold leading-6 shadow-[0_10px_24px_rgba(34,37,46,.08)]',
          isUser
            ? 'rounded-br-md border-[#d9cfe8]/64 bg-[#dcd3f0] text-[#1f2430]'
            : 'rounded-bl-md border-[#3c3228]/[0.08] bg-[#fbf8f3] text-[#2a2e35]',
          isTarotDraw ? 'w-full max-w-[92%] border-[#3c3228]/[0.08] bg-[#f6f1ea] px-3' : 'whitespace-pre-line',
        ].join(' ')}
      >
        {isTarotDraw ? (
          <TarotDrawBubble cards={message.tarotCards ?? []} summary={message.text} />
        ) : (
          message.text
        )}
      </div>
    </div>
  )
}

function TarotDrawBubble({ cards, summary }: { cards: ChatTarotCard[]; summary: string }) {
  return (
    <div className="space-y-3">
      <p className="text-[11px] font-black uppercase tracking-[0.16em] text-[#9b6f5e]">tarot draw</p>
      <p className="text-sm font-bold leading-6 text-[#1f2430]">{summary}</p>
      <div className="grid gap-3">
        {cards.map((card) => <TarotDrawCard key={`${card.position ?? 'single'}-${card.name}`} card={card} />)}
      </div>
    </div>
  )
}

function TarotDrawCard({ card }: { card: ChatTarotCard }) {
  return (
    <article className="overflow-hidden rounded-[22px] border border-[#3c3228]/[0.08] bg-[#fbf8f3] p-3 shadow-[0_8px_18px_rgba(34,37,46,.06)]">
      <div className="grid grid-cols-[68px_1fr] gap-3">
        <div className="flex aspect-[3/4] items-center justify-center overflow-hidden rounded-[16px] bg-[#efe8df]">
          {card.image ? (
            <img alt={`${card.name} tarot card`} className="h-full w-full object-cover" draggable={false} src={card.image} />
          ) : (
            <span className="text-[10px] font-black uppercase tracking-[0.12em] text-[#9b948c]">tarot</span>
          )}
        </div>
        <div className="min-w-0">
          {card.position ? (
            <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[#9b6f5e]">{card.position}</p>
          ) : null}
          <h3 className="brand-display text-2xl font-black leading-none text-[#1f2430]">{card.name}</h3>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {card.keywords.map((keyword) => (
              <span className="rounded-full bg-[#dcd3f0]/78 px-2 py-1 text-[10px] font-black text-[#1f2430]" key={keyword}>
                {keyword}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-3 space-y-2">
        <div className="rounded-[16px] bg-[#f3eee7] px-3 py-2">
          <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[#9b948c]">meaning</p>
          <p className="mt-1 text-xs font-bold leading-5 text-[#6f6a64]">{card.meaning}</p>
        </div>
        <div className="rounded-[16px] bg-[#efd8c9]/58 px-3 py-2">
          <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[#9b948c]">emotional guidance</p>
          <p className="mt-1 text-xs font-bold leading-5 text-[#6f6a64]">{card.guidance}</p>
        </div>
      </div>
    </article>
  )
}
