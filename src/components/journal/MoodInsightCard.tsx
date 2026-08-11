import type { JournalMoodDay, JournalWeeklyData } from '../../lib/journalData'

function TimelineDot({ day }: { day: JournalMoodDay }) {
  const hasEntry = day.count > 0

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div
        className={[
          'flex h-9 w-7 items-center justify-center rounded-full text-xs font-black',
          hasEntry ? 'bg-[#d8e5d7] text-[#22252e]' : 'bg-[#ede7dd] text-[#aaa39a]',
        ].join(' ')}
      >
        {hasEntry ? day.symbol : ''}
      </div>
      <p className="text-[10px] font-black text-[#8b8780]">{day.day}</p>
    </div>
  )
}

export function MoodInsightCard({ journal }: { journal: JournalWeeklyData }) {
  return (
    <section className="rounded-[28px] bg-[#fffaf3]/82 p-4 shadow-[0_14px_34px_rgba(34,37,46,.07)]">
      <div>
        <p className="text-xs font-black uppercase tracking-[0.16em] text-[#8b8780]">mood insight</p>
        <h2 className="brand-display mt-1 text-[30px] font-black leading-tight text-[#22252e]">
          What this week gently suggests
        </h2>
        <p className="mt-3 rounded-[24px] bg-[#f1eee7]/84 px-4 py-3 text-sm font-bold leading-6 text-[#3f4249]">
          {journal.moodInsight}
        </p>
      </div>

      <div className="mt-5 rounded-[24px] bg-[#f7efe2]/78 p-4">
        <p className="text-xs font-black uppercase tracking-[0.16em] text-[#8b8780]">place & time pattern</p>
        <p className="mt-2 text-sm font-bold leading-6 text-[#3f4249]">{journal.placePattern}</p>
        <p className="mt-2 text-sm font-bold leading-6 text-[#706c66]">{journal.timePattern}</p>
      </div>

      <div className="mt-4 grid grid-cols-7 gap-2">
        {journal.moodTimeline.map((day) => (
          <TimelineDot day={day} key={day.date} />
        ))}
      </div>
    </section>
  )
}
