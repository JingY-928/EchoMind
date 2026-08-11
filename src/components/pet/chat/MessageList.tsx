import { useEffect, useRef } from 'react'
import { MessageBubble } from './MessageBubble'
import type { PetMessage } from '../../../types/echo'

type MessageListProps = {
  isLoading: boolean
  loadingLabel: string
  messages: PetMessage[]
}

export function MessageList({ isLoading, loadingLabel, messages }: MessageListProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const node = scrollRef.current
    if (!node) return
    node.scrollTo({ top: node.scrollHeight, behavior: 'smooth' })
  }, [isLoading, messages])

  return (
    <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto px-5 pb-44 pt-4">
      <div className="mx-auto flex w-full max-w-[820px] flex-col gap-4">
        <div className="self-center rounded-full border border-[#3c3228]/[0.08] bg-[#fbf8f3]/78 px-3 py-1.5 text-[11px] font-bold text-[#9b948c] shadow-[0_6px_14px_rgba(34,37,46,.05)]">
          Today
        </div>
        {messages.map((message) => <MessageBubble key={message.id} message={message} />)}
        {isLoading ? (
          <div className="flex items-end gap-2">
            <div className="rounded-[24px] rounded-bl-md border border-[#3c3228]/[0.08] bg-[#fbf8f3] px-4 py-3 text-sm font-semibold leading-6 text-[#2a2e35] shadow-[0_10px_24px_rgba(34,37,46,.08)]">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#f28a5d] opacity-70" />
                {loadingLabel}
              </span>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}
