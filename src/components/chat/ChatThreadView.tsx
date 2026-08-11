import type { ChatMessage, ChatThread, Contact } from '../../types/social'
import { ChatComposer } from './ChatComposer'
import { MessageBubble } from './MessageBubble'
import { SocialAvatar } from './SocialAvatar'

type ChatThreadViewProps = {
  contact?: Contact
  messages: ChatMessage[]
  onAddFriend?: () => void
  onBack: () => void
  onSend: (text: string) => void
  thread: ChatThread
}

export function ChatThreadView({ contact, messages, onAddFriend, onBack, onSend, thread }: ChatThreadViewProps) {
  const canAddFriend = thread.type === 'mission_dm' && contact?.relationshipStatus === 'mission_contact'
  const requestSent = thread.type === 'mission_dm' && contact?.relationshipStatus === 'pending_friend'

  return (
    <section className="-mx-5 -mb-[calc(84px+env(safe-area-inset-bottom))] flex h-[calc(100dvh-88px-env(safe-area-inset-bottom))] min-h-[540px] flex-col overflow-hidden bg-[#f5f1ea] text-[#22252e] md:-mx-8">
      <header className="shrink-0 border-b border-[#3c3228]/[0.05] bg-[#f5f1ea]/96 px-5 py-3 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-[820px] items-center gap-3">
          <button
            aria-label="Back to chat list"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#efe8df] text-[#22252e]"
            onClick={onBack}
            type="button"
          >
            <svg aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" viewBox="0 0 24 24">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <SocialAvatar avatar={thread.avatar} name={thread.title} size="sm" />
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-base font-black text-[#22252e]">{thread.title}</h2>
            <p className="truncate text-xs font-bold text-[#706c66]">
              {thread.missionTitle ? `Met from: ${thread.missionTitle}` : thread.type === 'system' ? 'EchoMind notice' : 'Friend chat'}
            </p>
          </div>
          {canAddFriend || requestSent ? (
            <button
              className="rounded-full bg-[#efd8c9] px-3 py-2 text-xs font-black text-[#5f4236] disabled:opacity-70"
              disabled={requestSent}
              onClick={onAddFriend}
              type="button"
            >
              {requestSent ? 'Sent' : 'Add Friend'}
            </button>
          ) : null}
        </div>
        {thread.type === 'mission_dm' ? (
          <div className="mx-auto mt-2 flex w-full max-w-[820px] flex-wrap gap-2 pl-[52px]">
            {['Mute', 'Block', 'Report'].map((label) => (
              <button
                className="rounded-full bg-[#efe8df]/80 px-3 py-1.5 text-[11px] font-black text-[#706c66]"
                key={label}
                type="button"
              >
                {label}
              </button>
            ))}
          </div>
        ) : null}
      </header>

      <div className="flex-1 overflow-y-auto px-5 pb-32 pt-4 md:px-8">
        <div className="mx-auto flex w-full max-w-[820px] flex-col gap-3">
          {messages.length ? (
            messages.map((message) => (
              <MessageBubble key={message.id} message={message} showSenderName={thread.type === 'mission_group'} />
            ))
          ) : (
            <p className="mx-auto mt-8 max-w-[320px] rounded-[24px] border border-dashed border-[#3c3228]/[0.12] bg-[#fbf8f3]/72 p-5 text-center text-sm font-bold leading-6 text-[#706c66]">
              No messages yet. Start with a gentle hello.
            </p>
          )}
        </div>
      </div>

      <div className="fixed bottom-[calc(68px+env(safe-area-inset-bottom))] left-1/2 z-40 w-full max-w-[820px] -translate-x-1/2 bg-[linear-gradient(180deg,rgba(245,241,234,0)_0%,#f5f1ea_28%,#f5f1ea_100%)] px-4 pb-3 pt-5 md:px-8">
        <ChatComposer onSend={onSend} />
      </div>
    </section>
  )
}
