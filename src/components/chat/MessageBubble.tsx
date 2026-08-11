import { CURRENT_USER_ID } from '../../lib/socialStorage'
import type { ChatMessage } from '../../types/social'
import { SocialAvatar } from './SocialAvatar'

type MessageBubbleProps = {
  message: ChatMessage
  showSenderName?: boolean
}

export function MessageBubble({ message, showSenderName = false }: MessageBubbleProps) {
  const isMine = message.senderId === CURRENT_USER_ID
  const isSystem = message.type === 'system'
  const avatarName = isMine ? 'Me' : message.senderName || message.senderId
  const avatarTone = isMine ? 'me' : 'other'

  if (isSystem) {
    return (
      <div className="mx-auto max-w-[82%] rounded-full bg-[#efe8df]/80 px-4 py-2 text-center text-xs font-bold leading-5 text-[#7b746d]">
        {message.text}
      </div>
    )
  }

  return (
    <div className={['flex items-end gap-2.5', isMine ? 'justify-end' : 'justify-start'].join(' ')}>
      {!isMine ? <SocialAvatar avatar={message.senderAvatar} name={avatarName} size="sm" tone={avatarTone} /> : null}
      <div
        className={[
          'max-w-[72%] rounded-[22px] px-4 py-3 text-sm font-semibold leading-6 shadow-[0_10px_24px_rgba(34,37,46,.06)]',
          isMine
            ? 'rounded-br-md bg-[#dcd3f0] text-[#272534]'
            : 'rounded-bl-md border border-[#3c3228]/[0.07] bg-[#fbf8f3] text-[#2a2e35]',
        ].join(' ')}
      >
        {!isMine && showSenderName ? (
          <p className="mb-1 text-[11px] font-black text-[#8b867e]">{message.senderName}</p>
        ) : null}
        {message.text}
      </div>
      {isMine ? <SocialAvatar avatar={message.senderAvatar} name={avatarName} size="sm" tone={avatarTone} /> : null}
    </div>
  )
}
