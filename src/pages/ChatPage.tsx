import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ChatThreadList } from '../components/chat/ChatThreadList'
import { ChatThreadView } from '../components/chat/ChatThreadView'
import {
  CURRENT_USER_ID,
  getChatThread,
  listChatThreads,
  listFriends,
  listMessages,
  sendMessage,
} from '../lib/socialStorage'
import type { ChatThread, Contact } from '../types/social'

function sortThreads(threads: ChatThread[]) {
  return threads.slice().sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
}

function getThreadContact(thread: ChatThread, friends: Contact[]) {
  if (thread.type !== 'friend' && thread.type !== 'mission_dm') return undefined
  const participantId = thread.participantIds.find((id) => id !== CURRENT_USER_ID)
  return friends.find((friend) => friend.id === participantId)
}

export function ChatPage() {
  const navigate = useNavigate()
  const params = useParams()
  const [refreshToken, setRefreshToken] = useState(0)
  const selectedThreadId = params.threadId
  const allThreads = useMemo(() => listChatThreads(), [refreshToken])
  const friends = useMemo(() => listFriends(), [refreshToken])
  const selectedThread = selectedThreadId ? getChatThread(selectedThreadId) : null
  const selectedMessages = selectedThreadId ? listMessages(selectedThreadId) : []
  const selectedContact = selectedThread ? getThreadContact(selectedThread, friends) : undefined
  const messageThreads = useMemo(() => sortThreads(allThreads), [allThreads])

  function refresh() {
    setRefreshToken((token) => token + 1)
  }

  function handleSendMessage(threadId: string, text: string) {
    sendMessage(threadId, text)
    refresh()
  }

  if (selectedThreadId) {
    if (!selectedThread) {
      return (
        <div className="mx-auto max-w-[820px] pt-2">
          <button
            className="rounded-full bg-[#efe8df] px-4 py-2 text-sm font-black text-[#22252e]"
            onClick={() => navigate('/chat')}
            type="button"
          >
            Back to Messages
          </button>
          <p className="mt-4 rounded-[24px] bg-[#fbf8f3] p-5 text-sm font-bold text-[#706c66]">
            This chat is not available anymore.
          </p>
        </div>
      )
    }

    return (
      <ChatThreadView
        contact={selectedContact}
        messages={selectedMessages}
        onBack={() => navigate('/chat')}
        onSend={(text) => handleSendMessage(selectedThread.id, text)}
        thread={selectedThread}
      />
    )
  }

  return (
    <div className="mx-auto flex w-full max-w-[820px] flex-col gap-4">
      <div className="sticky top-0 z-40 -mx-5 -mt-[calc(18px+env(safe-area-inset-top))] bg-[#f5f1ea]/96 px-5 pb-2 pt-[calc(env(safe-area-inset-top)+8px)] backdrop-blur-xl md:-mx-8 md:px-8">
        <h1 className="text-center text-[17px] font-black text-[#1f2430]">Messages</h1>
      </div>

      <section className="pb-6">
        <ChatThreadList onOpenThread={(threadId) => navigate(`/chat/thread/${threadId}`)} threads={messageThreads} />
      </section>
    </div>
  )
}
