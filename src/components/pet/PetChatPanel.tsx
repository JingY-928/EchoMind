import { useState } from 'react'
import { ChatComposer } from './chat/ChatComposer'
import { ChatHeader } from './chat/ChatHeader'
import { MessageList } from './chat/MessageList'
import { QuickActions } from './chat/QuickActions'
import { usePetChat } from '../../hooks/usePetChat'

type PetChatPanelProps = {
  onOpenWardrobe?: () => void
}

export function PetChatPanel({}: PetChatPanelProps) {
  const [input, setInput] = useState('')
  const {
    contextLabel,
    recentCapsuleContext,
    petMessages,
    isPetLoading,
    petLoadingLabel,
    petError,
    askTarot,
    drawTarot,
    sendUserMessage,
  } = usePetChat()

  function handleSend(text = input) {
    sendUserMessage(text)
    setInput('')
  }

  function handleAskTarot() {
    askTarot(input)
    setInput('')
  }

  return (
    <section className="-mx-5 -mb-[calc(84px+env(safe-area-inset-bottom))] flex h-[calc(100dvh-124px-env(safe-area-inset-bottom))] min-h-[520px] flex-col overflow-hidden bg-[#f5f1ea] text-[#1f2430] md:-mx-8">
      <ChatHeader contextLabel={contextLabel} recentCapsuleContext={recentCapsuleContext} />
      <MessageList isLoading={isPetLoading} loadingLabel={petLoadingLabel} messages={petMessages} />

      <div className="fixed bottom-[calc(68px+env(safe-area-inset-bottom))] left-1/2 z-40 w-full max-w-[820px] -translate-x-1/2 bg-[linear-gradient(180deg,rgba(245,241,234,0)_0%,#f5f1ea_24%,#f5f1ea_100%)] px-4 pb-3 pt-5 md:px-8">
        <QuickActions
          disabled={isPetLoading}
          onAskTarot={handleAskTarot}
          onDrawTarot={() => drawTarot()}
          onDrawThreeCards={() => drawTarot('three')}
          onSendPrompt={handleSend}
        />
        <ChatComposer
          disabled={isPetLoading}
          input={input}
          onAskTarot={handleAskTarot}
          onChange={setInput}
          onSend={() => handleSend()}
        />
        {petError ? (
          <p className="mt-2 rounded-[18px] border border-[#f28a5d]/24 bg-[#fff2ed]/96 px-4 py-3 text-xs font-bold leading-5 text-[#8f4e3c] shadow-[0_12px_28px_rgba(34,37,46,.08)]">
            {petError}
          </p>
        ) : null}
      </div>
    </section>
  )
}
