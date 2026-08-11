import { useState } from 'react'

type ChatComposerProps = {
  onSend: (text: string) => void
  placeholder?: string
}

export function ChatComposer({ onSend, placeholder = 'Write a gentle message...' }: ChatComposerProps) {
  const [input, setInput] = useState('')

  function submit() {
    const text = input.trim()
    if (!text) return
    onSend(text)
    setInput('')
  }

  return (
    <form
      className="flex items-center gap-2 rounded-full border border-[#3c3228]/[0.08] bg-[#fbf8f3] p-2 shadow-[0_12px_30px_rgba(34,37,46,.08)]"
      onSubmit={(event) => {
        event.preventDefault()
        submit()
      }}
    >
      <input
        className="min-h-11 flex-1 bg-transparent px-3 text-sm font-semibold text-[#22252e] outline-none placeholder:text-[#9b948c]"
        onChange={(event) => setInput(event.target.value)}
        placeholder={placeholder}
        value={input}
      />
      <button
        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f2a07d] text-[#2f2b28] transition hover:brightness-105 disabled:opacity-50"
        disabled={!input.trim()}
        type="submit"
      >
        <span className="sr-only">Send message</span>
        <svg aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" viewBox="0 0 24 24">
          <path d="m5 12 14-7-4 14-3-6-7-1Z" />
        </svg>
      </button>
    </form>
  )
}
