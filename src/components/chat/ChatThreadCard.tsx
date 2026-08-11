import type { ChatThread } from '../../types/social'
import { SocialAvatar } from './SocialAvatar'

type ChatThreadCardProps = {
  thread: ChatThread
  onOpen: (threadId: string) => void
}

const typeLabels: Record<ChatThread['type'], string> = {
  friend: 'Friend',
  mission_dm: 'Mission DM',
  mission_group: 'Mission chat',
  system: 'Notice',
}

const timeFormatter = new Intl.DateTimeFormat('en-US', {
  hour: 'numeric',
  minute: '2-digit',
})

export function ChatThreadCard({ thread, onOpen }: ChatThreadCardProps) {
  return (
    <button
      className="w-full rounded-[24px] border border-[#3c3228]/[0.08] bg-[#fbf8f3]/90 p-4 text-left shadow-[0_14px_34px_rgba(34,37,46,.06)] transition hover:-translate-y-0.5 hover:bg-white"
      onClick={() => onOpen(thread.id)}
      type="button"
    >
      <div className="flex gap-3">
        <SocialAvatar avatar={thread.avatar} name={thread.title} />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="truncate text-base font-black text-[#22252e]">{thread.title}</h3>
              <p className="mt-1 text-[11px] font-black uppercase tracking-[0.12em] text-[#8b867e]">
                {typeLabels[thread.type]}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-xs font-bold text-[#8b867e]">{timeFormatter.format(new Date(thread.updatedAt))}</p>
              {thread.unreadCount ? (
                <span className="mt-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#f28a5d] px-1.5 text-[10px] font-black text-white">
                  {thread.unreadCount}
                </span>
              ) : null}
            </div>
          </div>
          <p className="mt-2 line-clamp-2 text-sm font-semibold leading-5 text-[#5f5a55]">
            {thread.lastMessage || 'No messages yet. Start with a gentle hello.'}
          </p>
          {thread.missionTitle ? (
            <p className="mt-3 rounded-full bg-[#f1ece4] px-3 py-1 text-xs font-bold text-[#766f67]">
              From: {thread.missionTitle}
            </p>
          ) : null}
        </div>
      </div>
    </button>
  )
}
