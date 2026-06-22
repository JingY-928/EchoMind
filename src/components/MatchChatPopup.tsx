import { AnimatePresence, motion } from 'framer-motion'
import { FormEvent, useEffect, useRef, useState } from 'react'
import type { GroupChatMessage, GroupChatTask } from '../lib/groupChatApi'

type MatchChatPopupProps = {
  currentUserId?: string
  error?: string
  groupId: string
  isOpen: boolean
  isSending?: boolean
  messages: GroupChatMessage[]
  onClose: () => void
  onSend: (messageText: string) => Promise<void> | void
  task?: GroupChatTask | null
  teammateName: string
  teammateAvatarUrl: string
}

function formatTime(timestamp: number) {
  return new Date(timestamp).toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function MatchChatPopup({
  currentUserId,
  error,
  groupId,
  isOpen,
  isSending = false,
  messages,
  onClose,
  onSend,
  task,
  teammateName,
  teammateAvatarUrl,
}: MatchChatPopupProps) {
  const [draft, setDraft] = useState('')
  const [isCollapsed, setIsCollapsed] = useState(false)
  const endRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!isCollapsed) {
      endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
    }
  }, [isCollapsed, messages])

  async function submitMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const cleanDraft = draft.trim()
    if (!cleanDraft) return

    await onSend(cleanDraft)
    setDraft('')
  }

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.section
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="fixed bottom-24 right-4 z-40 w-[min(380px,calc(100vw-32px))] overflow-hidden rounded-2xl border border-white/80 bg-[#fffaf1]/94 shadow-[0_24px_70px_rgba(34,37,46,.18)] backdrop-blur-xl"
          exit={{ opacity: 0, y: 18, scale: 0.98 }}
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
        >
          <div className="flex items-center justify-between gap-3 bg-[#f4dfcf] px-4 py-3">
            <button
              className="flex min-w-0 flex-1 items-center gap-3 text-left"
              onClick={() => setIsCollapsed((value) => !value)}
              type="button"
            >
              <img
                alt=""
                className="h-10 w-10 rounded-2xl bg-[#8db9b0] object-cover"
                src={teammateAvatarUrl}
              />
              <span className="min-w-0">
                <span className="block truncate text-sm font-black text-[#22252e]">Team chat</span>
                <span className="block truncate text-xs font-bold text-[#706c66]">
                  @{teammateName} / {groupId.slice(0, 8)}
                </span>
              </span>
            </button>
            <button
              className="flex h-9 min-w-12 items-center justify-center rounded-xl bg-[#fffaf1] px-3 text-xs font-black text-[#22252e] shadow-sm"
              onClick={() => setIsCollapsed((value) => !value)}
              type="button"
            >
              {isCollapsed ? 'Open' : 'Fold'}
            </button>
            <button
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#fffaf1] text-sm font-black text-[#22252e] shadow-sm"
              onClick={onClose}
              type="button"
            >
              x
            </button>
          </div>

          <AnimatePresence initial={false}>
            {!isCollapsed ? (
              <motion.div
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                initial={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
              >
                <div className="border-b border-white/80 bg-[#fffaf1]/82 px-4 py-3">
                  <p className="text-xs font-black uppercase tracking-[0.14em] text-[#706c66]">
                    shared task
                  </p>
                  <p className="mt-1 text-sm font-black leading-6 text-[#22252e]">
                    {task ? `Little Thing #${task.taskNumber}: ${task.taskText}` : 'Spin together to save the shared task.'}
                  </p>
                </div>

                <div className="max-h-72 space-y-3 overflow-y-auto bg-[#fffaf1]/76 px-4 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  <AnimatePresence initial={false}>
                    {messages.map((message) => {
                      const isMine = Boolean(currentUserId && message.senderId === currentUserId)
                      const isSystem = message.senderId === 'system'

                      return (
                        <motion.article
                          animate={{ opacity: 1, y: 0 }}
                          className={[
                            'flex items-start gap-3',
                            isSystem ? 'justify-center' : isMine ? 'justify-end' : 'justify-start',
                          ].join(' ')}
                          initial={{ opacity: 0, y: 10 }}
                          key={message.id}
                          layout
                          transition={{ duration: 0.2, ease: 'easeOut' }}
                        >
                          {!isMine && !isSystem ? (
                            <img
                              alt=""
                              className="h-9 w-9 rounded-xl bg-[#d9cfe8] object-cover"
                              src={message.avatarUrl}
                            />
                          ) : null}
                          <div
                            className={[
                              'min-w-0 max-w-[78%] rounded-2xl px-4 py-3 text-[#22252e] shadow-sm',
                              isSystem
                                ? 'max-w-full bg-[#e8bc52]/30 text-center'
                                : isMine
                                  ? 'rounded-tr-md bg-[#e8b7c8]'
                                  : 'rounded-tl-md bg-[#f1eee7]',
                            ].join(' ')}
                          >
                            <div className="mb-1 flex items-center justify-between gap-3">
                              <p className="text-xs font-black text-[#22252e]/64">{message.senderName}</p>
                              <p className="text-[10px] font-black uppercase tracking-[0.1em] text-[#706c66]/70">
                                {formatTime(message.timestamp)}
                              </p>
                            </div>
                            <p className="text-sm font-bold leading-6">{message.messageText}</p>
                          </div>
                          {isMine && !isSystem ? (
                            <img
                              alt=""
                              className="h-9 w-9 rounded-xl bg-[#e8b7c8] object-cover"
                              src={message.avatarUrl}
                            />
                          ) : null}
                        </motion.article>
                      )
                    })}
                  </AnimatePresence>
                  <div ref={endRef} />
                </div>

                {error ? (
                  <p className="mx-3 mb-3 rounded-2xl bg-[#f28a5d]/18 px-4 py-3 text-sm font-bold text-[#22252e]">
                    {error}
                  </p>
                ) : null}

                <form className="border-t border-white/80 bg-[#f1eee7]/76 p-3" onSubmit={submitMessage}>
                  <div className="flex gap-2">
                    <input
                      className="min-h-12 min-w-0 flex-1 rounded-2xl border border-[#22252e]/10 bg-[#fffaf1] px-4 text-sm font-bold text-[#22252e] outline-none placeholder:text-[#706c66]"
                      disabled={isSending}
                      maxLength={500}
                      onChange={(event) => setDraft(event.target.value)}
                      placeholder={`Message @${teammateName}`}
                      value={draft}
                    />
                    <button className="soft-button min-h-12 px-5 text-sm" disabled={isSending} type="submit">
                      {isSending ? '...' : 'Send'}
                    </button>
                  </div>
                </form>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </motion.section>
      ) : null}
    </AnimatePresence>
  )
}
