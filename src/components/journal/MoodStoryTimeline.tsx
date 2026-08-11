import { getTemplate } from '../../lib/appData'
import type { JournalMoodDay, JournalWeeklyData } from '../../lib/journalData'
import type { EmotionTag } from '../../types/echo'

function getDayAccent(day: JournalMoodDay) {
  if (!day.mood) return '#ded8cd'
  return getTemplate(day.mood as EmotionTag).accent
}

export function MoodStoryTimeline({ journal }: { journal: JournalWeeklyData }) {
  const strongestCount = Math.max(0, ...journal.moodTimeline.map((day) => day.count))

  return (
    <section className="rounded-[28px] bg-[#fffaf3]/82 p-4 shadow-[0_14px_34px_rgba(34,37,46,.07)]">
      <div>
        <p className="text-xs font-black uppercase tracking-[0.16em] text-[#8b8780]">mood story</p>
        <h2 className="brand-display mt-1 text-[30px] font-black leading-tight text-[#22252e]">
          Your Mood Story
        </h2>
        <p className="mt-2 text-sm font-bold leading-6 text-[#706c66]">Small feelings also count.</p>
      </div>

      <div className="mt-5 grid grid-cols-7 gap-2">
        {journal.moodTimeline.map((day) => {
          const hasEntry = day.count > 0
          const isStrongest = hasEntry && day.count === strongestCount
          const accent = getDayAccent(day)

          return (
            <div className="flex flex-col items-center gap-2" key={day.date}>
              <div
                className={[
                  'flex h-11 w-9 items-center justify-center rounded-full text-sm font-black transition',
                  hasEntry ? 'text-[#22252e] shadow-[0_8px_16px_rgba(34,37,46,.10)]' : 'text-[#aaa39a]',
                  isStrongest ? 'ring-2 ring-[#22252e]/15' : '',
                ].join(' ')}
                style={{ background: hasEntry ? accent : '#ede7dd' }}
                title={day.mood ?? 'No capsule recorded'}
              >
                {hasEntry ? day.symbol : ''}
              </div>
              <div className="text-center">
                <p className="text-[11px] font-black text-[#706c66]">{day.day}</p>
                <p className="mt-0.5 text-[10px] font-bold text-[#9a938a]">{day.count ? `${day.count}x` : 'quiet'}</p>
              </div>
            </div>
          )
        })}
      </div>

      {journal.mostRecordedPlace ? (
        <p className="mt-5 rounded-[22px] bg-[#f1eee7]/86 px-4 py-3 text-sm font-bold leading-6 text-[#706c66]">
          You returned most often to <span className="font-black text-[#22252e]">{journal.mostRecordedPlace}</span>.
        </p>
      ) : (
        <p className="mt-5 rounded-[22px] bg-[#f1eee7]/86 px-4 py-3 text-sm font-bold leading-6 text-[#706c66]">
          Your campus mood trail has not started yet.
        </p>
      )}
    </section>
  )
}
