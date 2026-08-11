import { Link } from 'react-router-dom'
import type { JournalRecommendedMission, JournalWeeklyData } from '../../lib/journalData'

function MissionRecommendation({ mission }: { mission: JournalRecommendedMission }) {
  return (
    <article className="rounded-[24px] bg-[#fffaf3]/88 p-4 shadow-[0_10px_24px_rgba(34,37,46,.06)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.14em] text-[#8b8780]">
            {mission.location}
          </p>
          <h3 className="mt-1 text-base font-black leading-6 text-[#22252e]">{mission.title}</h3>
        </div>
        <span className="rounded-full bg-[#e8bc52]/82 px-3 py-1.5 text-xs font-black text-[#22252e]">
          +{mission.rewardPoints}
        </span>
      </div>
      <p className="mt-2 text-sm font-semibold leading-6 text-[#706c66]">{mission.description}</p>
      <p className="mt-3 rounded-[20px] bg-[#f1eee7]/86 px-3 py-2 text-xs font-bold leading-5 text-[#3f4249]">
        {mission.reason}
      </p>
    </article>
  )
}

export function RecommendedTinyMissions({ journal }: { journal: JournalWeeklyData }) {
  return (
    <section className="rounded-[28px] bg-[#d8e5d7]/74 p-4 shadow-[0_14px_34px_rgba(34,37,46,.07)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.16em] text-[#706c66]">recommended tiny missions</p>
          <h2 className="brand-display mt-1 text-[30px] font-black leading-tight text-[#22252e]">
            One small action for next time
          </h2>
        </div>
        <Link className="rounded-full bg-[#fffaf3] px-4 py-2 text-xs font-black text-[#22252e]" to="/map">
          Map
        </Link>
      </div>

      <div className="mt-4 space-y-3">
        {journal.recommendedMissions.length ? (
          journal.recommendedMissions.map((mission) => <MissionRecommendation key={mission.id} mission={mission} />)
        ) : (
          <p className="rounded-[24px] bg-[#fffaf3]/82 px-4 py-3 text-sm font-bold leading-6 text-[#706c66]">
            Tiny will recommend missions once campus mission data is available.
          </p>
        )}
      </div>
    </section>
  )
}
