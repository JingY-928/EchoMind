import type { KeyboardEvent } from 'react'

type ChatComposerProps = {
  disabled?: boolean
  input: string
  onAskTarot: () => void
  onChange: (value: string) => void
  onSend: () => void
}

export function ChatComposer({ disabled = false, input, onAskTarot, onChange, onSend }: ChatComposerProps) {
  const canSend = input.trim().length > 0 && !disabled

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key !== 'Enter' || event.shiftKey) return
    event.preventDefault()
    if (canSend) onSend()
  }

  return (
    <form
      className="flex items-end gap-2 rounded-[28px] border border-[#3c3228]/[0.08] bg-[#fbf8f3]/96 p-2 shadow-[0_18px_36px_rgba(34,37,46,.10)] backdrop-blur-xl"
      onSubmit={(event) => {
        event.preventDefault()
        if (canSend) onSend()
      }}
    >
      <button
        aria-label="Ask Tarot"
        className="mb-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#efe8df] text-[#6f5f55] transition hover:bg-[#e7ded2] disabled:opacity-50"
        disabled={disabled}
        onClick={onAskTarot}
        type="button"
      >
        <SparkleIcon />
      </button>
      <textarea
        className="max-h-28 min-h-10 flex-1 resize-none bg-transparent px-1 py-2 text-sm font-semibold leading-5 text-[#1f2430] outline-none placeholder:text-[#9b948c]"
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Talk to Echo..."
        rows={1}
        value={input}
      />
      <button
        aria-label="Send message"
        className="mb-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f6c6a8] text-[#1f2430] shadow-[0_8px_18px_rgba(242,138,93,.14)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-45"
        disabled={!canSend}
        type="submit"
      >
        <SendIcon />
      </button>
    </form>
  )
}

function SendIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" viewBox="0 0 24 24">
      <path d="M5 12h13" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  )
}

function SparkleIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
      <path d="m12 3 1.6 5.2L19 10l-5.4 1.8L12 17l-1.6-5.2L5 10l5.4-1.8L12 3Z" />
      <path d="m18 15 .7 2.2L21 18l-2.3.8L18 21l-.7-2.2L15 18l2.3-.8L18 15Z" />
    </svg>
  )
}
