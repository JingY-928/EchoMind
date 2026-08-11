import { useEffect, useState } from 'react'
import type { JournalWeeklyData } from '../../lib/journalData'

const PLAN_STORAGE_KEY = 'echomind_next_week_small_plan'

const planOptions = [
  'Record one feeling after class',
  'Join one campus mission',
  'Talk to Tiny when I feel tired',
  'Take a short walk',
]

function getSuggestedPlan(journal: JournalWeeklyData) {
  const primaryMood = journal.dominantMoods[0]
  if (primaryMood === 'Anxious' || primaryMood === 'Stressed') return 'Take a short walk'
  if (primaryMood === 'Sad' || primaryMood === 'Homesick') return 'Talk to Tiny when I feel tired'
  if (journal.joinedMissions.length === 0) return 'Join one campus mission'
  return 'Record one feeling after class'
}

export function NextWeekSmallPlanCard({ journal }: { journal: JournalWeeklyData }) {
  const [selectedPlan, setSelectedPlan] = useState('')
  const suggestedPlan = getSuggestedPlan(journal)

  useEffect(() => {
    setSelectedPlan(localStorage.getItem(PLAN_STORAGE_KEY) ?? '')
  }, [])

  function handleSelect(plan: string) {
    setSelectedPlan(plan)
    localStorage.setItem(PLAN_STORAGE_KEY, plan)
  }

  return (
    <section className="rounded-[28px] bg-[#fffaf3]/82 p-4 shadow-[0_14px_34px_rgba(34,37,46,.07)]">
      <p className="text-xs font-black uppercase tracking-[0.16em] text-[#8b8780]">next week small plan</p>
      <h2 className="brand-display mt-1 text-[30px] font-black leading-tight text-[#22252e]">
        Choose one gentle thing
      </h2>
      <p className="mt-2 text-sm font-bold leading-6 text-[#706c66]">
        Tiny suggests: <span className="font-black text-[#22252e]">{suggestedPlan}</span>
      </p>

      <div className="mt-4 grid gap-2">
        {planOptions.map((plan) => {
          const isSelected = selectedPlan === plan

          return (
            <button
              aria-pressed={isSelected}
              className={[
                'rounded-[22px] px-4 py-3 text-left text-sm font-black transition',
                isSelected ? 'bg-[#22252e] text-[#fffaf3]' : 'bg-[#f1eee7]/86 text-[#3f4249] hover:bg-[#eadfce]',
              ].join(' ')}
              key={plan}
              onClick={() => handleSelect(plan)}
              type="button"
            >
              {plan}
            </button>
          )
        })}
      </div>

      {selectedPlan ? (
        <p className="mt-4 rounded-[20px] bg-[#d8e5d7]/70 px-4 py-3 text-sm font-bold leading-6 text-[#3f4249]">
          Saved for next week: {selectedPlan}
        </p>
      ) : null}
    </section>
  )
}
