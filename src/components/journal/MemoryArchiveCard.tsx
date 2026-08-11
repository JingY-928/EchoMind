import type { JournalWeeklyData } from '../../lib/journalData'

const archiveFilters = ['Mood', 'Date', 'Location', 'Text', 'Voice', 'Public', 'Private']

export function MemoryArchiveCard({ journal }: { journal: JournalWeeklyData }) {
  return (
    <section className="rounded-[28px] bg-[#f7efe2]/78 p-4 shadow-[0_14px_34px_rgba(34,37,46,.07)]">
      <p className="text-xs font-black uppercase tracking-[0.16em] text-[#8b8780]">memory archive</p>
      <h2 className="brand-display mt-1 text-[30px] font-black leading-tight text-[#22252e]">
        Find older capsules later
      </h2>
      <p className="mt-2 text-sm font-bold leading-6 text-[#706c66]">
        Your archive will help you revisit capsules by mood, date, location, voice, text, and visibility.
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {archiveFilters.map((filter) => (
          <span className="rounded-full bg-[#fffaf3]/86 px-3 py-1.5 text-xs font-black text-[#3f4249]" key={filter}>
            {filter}
          </span>
        ))}
      </div>

      <div className="mt-4 rounded-[22px] bg-[#fffaf3]/72 px-4 py-3">
        <p className="text-sm font-black text-[#22252e]">{journal.capsuleCount} capsules from this week are ready to become archive memories.</p>
        <p className="mt-1 text-xs font-bold leading-5 text-[#8b8780]">
          Full archive filtering can be connected after the capsule history view is added.
        </p>
      </div>
    </section>
  )
}
