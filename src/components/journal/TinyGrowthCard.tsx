import { TinyAvatar } from '../TinyAvatar'
import type { JournalWeeklyData } from '../../lib/journalData'

export function TinyGrowthCard({ journal }: { journal: JournalWeeklyData }) {
  const remainingPoints = Math.max(0, 600 - journal.skinPoints)
  const progress = Math.min(100, Math.max(0, journal.estimatedTinyGrowthProgress))

  return (
    <section className="rounded-[28px] bg-[#e7dcef]/74 p-4 shadow-[0_14px_34px_rgba(34,37,46,.07)]">
      <div className="flex items-center gap-4">
        <TinyAvatar className="shrink-0" size="sm" />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-[#706c66]">tiny grew with you</p>
          <h2 className="brand-display mt-1 text-[30px] font-black leading-tight text-[#22252e]">
            Tiny grew a little because you kept showing up.
          </h2>
        </div>
      </div>

      <div className="mt-5 rounded-[24px] bg-[#fffaf3]/72 p-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-black text-[#22252e]">{journal.skinPoints} Echo Points</p>
          <p className="text-xs font-black uppercase tracking-[0.12em] text-[#706c66]">{progress}% growth</p>
        </div>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-[#ded8cd]">
          <div
            className="h-full rounded-full bg-[linear-gradient(90deg,#f6c6a8,#f28a5d)]"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-3 text-sm font-bold leading-6 text-[#706c66]">
          {remainingPoints > 0
            ? `${remainingPoints} Echo Points toward the next estimated growth step.`
            : 'Tiny has reached this estimated growth step.'}
        </p>
      </div>

      <div className="mt-4">
        {journal.unlockedSkins.length ? (
          <div className="flex flex-wrap gap-2">
            {journal.unlockedSkins.map((item) => (
              <span className="rounded-full bg-[#fffaf3]/78 px-3 py-1.5 text-xs font-black text-[#3f4249]" key={item}>
                {item}
              </span>
            ))}
          </div>
        ) : (
          <p className="rounded-[22px] bg-[#fffaf3]/70 px-4 py-3 text-sm font-bold leading-6 text-[#706c66]">
            Tiny is still growing with you. Keep collecting small moments.
          </p>
        )}
      </div>

      {journal.unavailable.tinyGrowthRulesNotConnected ? (
        <p className="mt-4 text-xs font-bold leading-5 text-[#706c66]">
          Growth is shown as estimated progress until the full Tiny growth stage rules are connected.
        </p>
      ) : null}
    </section>
  )
}
