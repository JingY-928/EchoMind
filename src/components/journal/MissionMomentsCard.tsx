import type { JournalJoinedMission, JournalWeeklyData } from '../../lib/journalData'

const joinedDateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
})

function MissionMoment({ mission }: { mission: JournalJoinedMission }) {
  return (
    <article className="rounded-[24px] bg-[#fffaf3]/86 p-4 shadow-[0_10px_24px_rgba(34,37,46,.05)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.14em] text-[#8b8780]">campus memory</p>
          <h3 className="mt-1 text-base font-black leading-6 text-[#22252e]">{mission.title}</h3>
          <p className="mt-1 text-sm font-bold text-[#706c66]">{mission.location}</p>
        </div>
        <span className="rounded-full bg-[#e8bc52]/82 px-3 py-1.5 text-xs font-black text-[#22252e]">
          +{mission.rewardPoints}
        </span>
      </div>
      <p className="mt-3 text-xs font-bold uppercase tracking-[0.12em] text-[#8b8780]">
        Joined {mission.joinedAt ? joinedDateFormatter.format(new Date(mission.joinedAt)) : 'time not recorded'}
      </p>
    </article>
  )
}

export function MissionMomentsCard({ journal }: { journal: JournalWeeklyData }) {
  return (
    <section className="rounded-[28px] bg-[#fffaf3]/82 p-4 shadow-[0_14px_34px_rgba(34,37,46,.07)]">
      <div>
        <p className="text-xs font-black uppercase tracking-[0.16em] text-[#8b8780]">mission moments</p>
        <h2 className="brand-display mt-1 text-[30px] font-black leading-tight text-[#22252e]">
          Campus memories from this week
        </h2>
        <p className="mt-2 text-sm font-bold leading-6 text-[#706c66]">
          {journal.joinedMissions.length
            ? `You joined ${journal.joinedMissions.length} gentle campus mission${journal.joinedMissions.length === 1 ? '' : 's'} and gathered ${journal.joinedMissionPoints} Echo Points.`
            : 'No campus moments yet. Join a gentle mission from the map when you are ready.'}
        </p>
      </div>

      <div className="mt-4 space-y-3">
        {journal.joinedMissions.length ? (
          journal.joinedMissions.map((mission) => <MissionMoment key={mission.id} mission={mission} />)
        ) : (
          <p className="rounded-[24px] bg-[#f1eee7]/84 px-4 py-3 text-sm font-bold leading-6 text-[#706c66]">
            Your campus memory space is waiting for a first mission.
          </p>
        )}
      </div>

      {journal.unavailable.missionCompletionNotConnected ? (
        <p className="mt-4 text-xs font-bold leading-5 text-[#706c66]">
          Joined missions are shown here. Completion tracking is coming soon.
        </p>
      ) : null}
    </section>
  )
}
