import { TinyAvatar } from '../TinyAvatar'
import type { JournalWeeklyData } from '../../lib/journalData'

function pluralize(count: number, singular: string, plural = `${singular}s`) {
  return count === 1 ? singular : plural
}

export function WeeklyFeelingCard({ journal }: { journal: JournalWeeklyData }) {
  const dominantMood = journal.dominantMoods[0] ?? 'Quiet'
  const moodTags = journal.dominantMoods.length ? journal.dominantMoods : ['Quiet week']
  const capsuleLine = journal.capsuleCount
    ? `You created ${journal.capsuleCount} small ${pluralize(journal.capsuleCount, 'capsule')} this week.`
    : 'Your journal is quiet for now. One small feeling is enough to begin.'

  return (
    <section className="overflow-hidden rounded-[30px] bg-[linear-gradient(145deg,#fff8ec_0%,#f5dfbd_48%,#d8e5d7_100%)] p-5 shadow-[0_18px_42px_rgba(34,37,46,.10)]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-[#706c66]">{journal.dateRange}</p>
          <h1 className="brand-display mt-2 text-[38px] font-black leading-none text-[#22252e]">
            This Week's Feeling
          </h1>
          <p className="mt-3 text-sm font-bold leading-6 text-[#3f4249]">
            You showed up for yourself in small ways this week.
          </p>
        </div>
        <TinyAvatar className="-mr-3 -mt-3 shrink-0" imageClassName="drop-shadow-[0_14px_20px_rgba(34,37,46,.12)]" size="sm" />
      </div>

      <div className="mt-5 rounded-[24px] bg-[#fffaf3]/72 p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.14em] text-[#8b8780]">main mood</p>
            <p className="mt-1 text-2xl font-black text-[#22252e]">{dominantMood}</p>
          </div>
          <div className="rounded-full bg-[#22252e] px-4 py-2 text-sm font-black text-[#fffaf3]">
            {journal.capsuleCount} {pluralize(journal.capsuleCount, 'memory', 'memories')}
          </div>
        </div>
        <p className="mt-3 text-sm font-bold leading-6 text-[#706c66]">{capsuleLine}</p>
        {journal.capsuleCount > 0 ? (
          <p className="mt-2 text-sm font-semibold leading-6 text-[#706c66]">{journal.moodSummary}</p>
        ) : null}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {moodTags.map((mood) => (
          <span className="rounded-full bg-[#fffaf3]/80 px-3 py-1.5 text-xs font-black text-[#3f4249]" key={mood}>
            {mood}
          </span>
        ))}
        {journal.voiceCapsuleCount > 0 ? (
          <span className="rounded-full bg-[#f6c6a8]/76 px-3 py-1.5 text-xs font-black text-[#3f4249]">
            {journal.voiceCapsuleCount} voice {pluralize(journal.voiceCapsuleCount, 'capsule')}
          </span>
        ) : null}
      </div>
    </section>
  )
}
