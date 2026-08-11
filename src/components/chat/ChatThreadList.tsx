import type { ChatThread } from '../../types/social'
import { ChatThreadCard } from './ChatThreadCard'

type ChatThreadListProps = {
  threads: ChatThread[]
  onOpenThread: (threadId: string) => void
}

export function ChatThreadList({ threads, onOpenThread }: ChatThreadListProps) {
  if (!threads.length) {
    return (
      <div className="rounded-[28px] border border-dashed border-[#3c3228]/[0.12] bg-[#fbf8f3]/72 p-6 text-center">
        <p className="text-sm font-bold leading-6 text-[#706c66]">
          No messages yet. Join a mission and start a team chat from the map.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {threads.map((thread) => (
        <ChatThreadCard key={thread.id} onOpen={onOpenThread} thread={thread} />
      ))}
    </div>
  )
}
