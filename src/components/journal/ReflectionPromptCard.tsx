import { useEffect, useState } from 'react'
import type { JournalWeeklyData } from '../../lib/journalData'

const REFLECTION_STORAGE_KEY = 'echomind_weekly_reflection_note'

const prompts = [
  'What made you feel a little lighter this week?',
  'What drained your energy this week?',
  'Where did you feel most like yourself?',
  'What is one small thing Tiny should remember with you?',
]

export function ReflectionPromptCard({ journal }: { journal: JournalWeeklyData }) {
  const prompt = prompts[(journal.capsuleCount + journal.joinedMissions.length) % prompts.length]
  const [reflection, setReflection] = useState('')

  useEffect(() => {
    setReflection(localStorage.getItem(REFLECTION_STORAGE_KEY) ?? '')
  }, [])

  function handleReflectionChange(value: string) {
    setReflection(value)
    localStorage.setItem(REFLECTION_STORAGE_KEY, value)
  }

  return (
    <section className="rounded-[28px] bg-[#22252e] p-5 text-[#fffaf3] shadow-[0_18px_42px_rgba(34,37,46,.12)]">
      <p className="text-xs font-black uppercase tracking-[0.18em] text-[#fffaf3]/62">a gentle question</p>
      <h2 className="mt-3 text-2xl font-black leading-8">{prompt}</h2>
      <p className="mt-3 text-sm font-semibold leading-6 text-[#fffaf3]/72">
        Write a few words for yourself. This reflection is saved on this device for now.
      </p>
      <textarea
        className="mt-5 min-h-[118px] w-full resize-none rounded-[24px] border border-[#fffaf3]/12 bg-[#fffaf3]/92 px-4 py-3 text-sm font-bold leading-6 text-[#22252e] outline-none placeholder:text-[#8b8780] focus:border-[#f6c6a8]"
        onChange={(event) => handleReflectionChange(event.target.value)}
        placeholder="Write one small reflection..."
        value={reflection}
      />
      <p className="mt-3 text-xs font-bold leading-5 text-[#fffaf3]/58">
        {reflection.trim() ? 'Saved locally.' : 'No pressure. A sentence is enough.'}
      </p>
    </section>
  )
}
