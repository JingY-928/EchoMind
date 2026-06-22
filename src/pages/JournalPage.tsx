import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageCard } from '../components/PageCard'
import { ToyPet } from '../components/ToyPet'
import { getWeeklyJournalData, type JournalJoinedMission, type JournalWeeklyData } from '../lib/journalData'

export function JournalPage() {
  const [journal, setJournal] = useState<JournalWeeklyData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true

    getWeeklyJournalData()
      .then((data) => {
        if (!isMounted) return
        setJournal(data)
        setError('')
      })
      .catch((journalError: unknown) => {
        if (!isMounted) return
        setError(journalError instanceof Error ? journalError.message : 'Journal could not load right now.')
      })
      .finally(() => {
        if (isMounted) setIsLoading(false)
      })

    return () => {
      isMounted = false
    }
  }, [])

  if (isLoading) return <JournalLoadingState />
  if (error) return <JournalErrorState error={error} />
  if (!journal) return <JournalShell><EmptyJournalState /></JournalShell>

  return (
    <JournalShell>
      <JournalHeader journal={journal} />
      <WeeklySnapshot journal={journal} />
      <MoodTimeline journal={journal} />
      <MoodSummary journal={journal} />
      <TinyGrowthWardrobe journal={journal} />
      <JoinedCampusMissions journal={journal} />
      <UnconnectedDataNotice journal={journal} />
    </JournalShell>
  )
}

function JournalShell({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto flex min-h-[calc(100vh-180px)] w-full max-w-[430px] flex-col gap-4">{children}</div>
}

function JournalHeader({ journal }: { journal: JournalWeeklyData }) {
  return (
    <header className="rounded-[28px] bg-[#fffaf1]/76 p-4 shadow-[0_18px_45px_rgba(34,37,46,.10)]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-[#706c66]">{journal.dateRange}</p>
          <h1 className="brand-display mt-2 text-[40px] font-black leading-none text-[#22252e]">
            Weekly Journal
          </h1>
          <p className="mt-3 max-w-[270px] text-sm font-bold leading-6 text-[#706c66]">
            A weekly reflection built from your real EchoMind activity.
          </p>
        </div>
        <ToyPet size="sm" />
      </div>
    </header>
  )
}

function WeeklySnapshot({ journal }: { journal: JournalWeeklyData }) {
  const chips = [
    { label: 'Capsules', value: journal.capsuleCount },
    { label: 'Text', value: journal.textCapsuleCount },
    { label: 'Voice', value: journal.voiceCapsuleCount },
    { label: 'Joined Missions', value: journal.joinedMissions.length },
  ]

  return (
    <PageCard className="bg-[#8db9b0]/72 p-4">
      <SectionTitle eyebrow="weekly snapshot" title="What Tiny can truly see this week." />
      <p className="mt-3 text-sm font-bold leading-6 text-[#3f4249]">{journal.moodSummary}</p>
      <div className="mt-5 grid grid-cols-2 gap-3">
        {chips.map((chip) => (
          <div className="rounded-[22px] bg-[#fffaf1]/78 px-4 py-3" key={chip.label}>
            <p className="text-2xl font-black text-[#22252e]">{chip.value}</p>
            <p className="text-xs font-black uppercase tracking-[0.12em] text-[#706c66]">{chip.label}</p>
          </div>
        ))}
      </div>
    </PageCard>
  )
}

function MoodTimeline({ journal }: { journal: JournalWeeklyData }) {
  return (
    <PageCard className="bg-[#fffaf1]/78 p-4">
      <SectionTitle eyebrow="mood timeline" title="Your recorded moods, day by day." />
      <div className="mt-4 grid grid-cols-7 gap-1">
        {journal.moodTimeline.map((day) => (
          <div className="rounded-[16px] bg-[#f1eee7] px-1 py-2.5 text-center" key={day.date}>
            <p className="text-[11px] font-black text-[#706c66]">{day.day}</p>
            <p className="mt-1 text-lg">{day.symbol}</p>
            <p className="mt-1 text-[10px] font-black text-[#706c66]">{day.count}</p>
          </div>
        ))}
      </div>
      {journal.capsuleCount ? (
        <p className="mt-4 text-sm font-bold leading-6 text-[#706c66]">
          Most recorded place:{' '}
          <span className="font-black text-[#f28a5d]">{journal.mostRecordedPlace ?? 'No place yet'}</span>
        </p>
      ) : (
        <EmptyInline message="No capsule mood timeline yet. Record a Mood or Voice Capsule to start filling this week." />
      )}
    </PageCard>
  )
}

function MoodSummary({ journal }: { journal: JournalWeeklyData }) {
  return (
    <PageCard className="bg-[#fffaf1]/78 p-4">
      <SectionTitle eyebrow="mood summary" title="A gentle summary from real capsules." />
      {journal.dominantMoods.length ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {journal.dominantMoods.map((mood) => (
            <span className="rounded-full bg-[#d9cfe8] px-4 py-2 text-sm font-black text-[#22252e]" key={mood}>
              {mood}
            </span>
          ))}
        </div>
      ) : (
        <EmptyInline message="No dominant mood yet because there are no capsules from this week." />
      )}
      <p className="mt-4 rounded-[24px] bg-[#f1eee7] px-4 py-3 text-sm font-bold leading-6 text-[#3f4249]">
        {journal.moodSummary}
      </p>
    </PageCard>
  )
}

function TinyGrowthWardrobe({ journal }: { journal: JournalWeeklyData }) {
  return (
    <PageCard className="bg-[#fffaf1]/78 p-4">
      <SectionTitle eyebrow="tiny growth & skins" title="Estimated progress from saved Tiny Looks data." />
      <div className="mt-4 flex items-center gap-4">
        <ToyPet size="sm" />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-black text-[#22252e]">{journal.skinPoints} Echo Points</p>
          <div className="mt-3 h-4 overflow-hidden rounded-full bg-[#f1eee7]">
            <div
              className="h-full rounded-full bg-[#f28a5d]"
              style={{ width: `${journal.estimatedTinyGrowthProgress}%` }}
            />
          </div>
          <p className="mt-2 text-xs font-black uppercase tracking-[0.12em] text-[#706c66]">
            Estimated Tiny growth progress: {journal.estimatedTinyGrowthProgress}%
          </p>
        </div>
      </div>
      {journal.unlockedSkins.length ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {journal.unlockedSkins.map((item) => (
            <span className="rounded-full bg-[#e8bc52]/78 px-3 py-1.5 text-xs font-black text-[#22252e]" key={item}>
              {item}
            </span>
          ))}
        </div>
      ) : (
        <EmptyInline message="No unlocked Tiny Looks yet. Redeemed skins will appear here." />
      )}
      <p className="mt-4 text-xs font-bold leading-5 text-[#706c66]">
        This is estimated progress only. The full Tiny growth stage rule system is not connected yet.
      </p>
    </PageCard>
  )
}

function JoinedCampusMissions({ journal }: { journal: JournalWeeklyData }) {
  return (
    <PageCard className="bg-[#fffaf1]/78 p-4">
      <SectionTitle eyebrow="joined campus missions" title="Missions you actually joined on the map." />
      <p className="mt-2 text-sm font-bold text-[#706c66]">
        {journal.joinedMissions.length} joined missions · +{journal.joinedMissionPoints} possible mission points
      </p>
      <div className="mt-4 space-y-3">
        {journal.joinedMissions.length ? (
          journal.joinedMissions.map((mission) => <JoinedMissionCard key={mission.id} mission={mission} />)
        ) : (
          <EmptyInline message="No joined campus missions yet. Join a Tiny Mission from the map to see it here." />
        )}
      </div>
    </PageCard>
  )
}

function JoinedMissionCard({ mission }: { mission: JournalJoinedMission }) {
  return (
    <article className="rounded-[22px] bg-[#f1eee7] p-3.5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-black leading-5 text-[#22252e]">{mission.title}</h3>
          <p className="mt-1 text-xs font-bold text-[#706c66]">{mission.location}</p>
        </div>
        <span className="rounded-full bg-[#e8bc52]/86 px-3 py-1 text-xs font-black text-[#22252e]">
          +{mission.rewardPoints}
        </span>
      </div>
      <p className="mt-3 text-xs font-bold text-[#706c66]">
        Joined:{' '}
        {mission.joinedAt ? new Date(mission.joinedAt).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }) : 'time not recorded'}
      </p>
    </article>
  )
}

function UnconnectedDataNotice({ journal }: { journal: JournalWeeklyData }) {
  const notices = [
    journal.unavailable.interactionsNotConnected ? 'Interaction data is not connected yet.' : '',
    journal.unavailable.missionCompletionNotConnected
      ? 'Completion tracking is not connected yet. These are missions you joined.'
      : '',
    journal.unavailable.tinyGrowthRulesNotConnected
      ? 'Full Tiny growth stages are not connected yet, so growth is shown as estimated progress.'
      : '',
  ].filter(Boolean)

  return (
    <section className="rounded-[28px] bg-[#fffaf1] p-4 shadow-[0_18px_45px_rgba(34,37,46,.10)]">
      <SectionTitle eyebrow="unconnected data notice" title="What Tiny is not guessing." />
      <div className="mt-4 space-y-2">
        {notices.map((notice) => (
          <p className="rounded-[20px] bg-[#f1eee7] px-4 py-3 text-sm font-bold leading-6 text-[#706c66]" key={notice}>
            {notice}
          </p>
        ))}
      </div>
    </section>
  )
}

function EmptyJournalState() {
  return (
    <PageCard className="bg-[#fffaf1]/78 p-5 text-center">
      <ToyPet size="lg" />
      <h1 className="brand-display mt-5 text-4xl font-black text-[#22252e]">No journal data yet.</h1>
      <p className="mt-3 text-sm font-bold leading-6 text-[#706c66]">
        Record a capsule, unlock a Tiny item, or join a campus mission to start your weekly reflection.
      </p>
      <div className="mt-5 flex gap-3">
        <Link className="soft-button flex-1 bg-[#f28a5d] px-4 text-sm" to="/record">
          Record capsule
        </Link>
        <Link className="soft-button flex-1 px-4 text-sm" to="/map">
          Open map
        </Link>
      </div>
    </PageCard>
  )
}

function EmptyInline({ message }: { message: string }) {
  return <p className="mt-4 rounded-[22px] bg-[#f1eee7] px-4 py-3 text-sm font-bold leading-6 text-[#706c66]">{message}</p>
}

function JournalLoadingState() {
  return (
    <JournalShell>
      <PageCard className="bg-[#fffaf1]/78 p-5 text-center">
        <ToyPet size="lg" />
        <h1 className="brand-display mt-5 text-4xl font-black text-[#22252e]">Tiny is collecting your real week.</h1>
        <p className="mt-3 text-sm font-bold leading-6 text-[#706c66]">
          Loading saved capsules, Tiny Looks data, and joined missions.
        </p>
      </PageCard>
    </JournalShell>
  )
}

function JournalErrorState({ error }: { error: string }) {
  return (
    <JournalShell>
      <PageCard className="bg-[#fffaf1]/78 p-5 text-center">
        <ToyPet size="lg" />
        <h1 className="brand-display mt-5 text-4xl font-black text-[#22252e]">Journal could not load.</h1>
        <p className="mt-3 rounded-[22px] bg-[#f1eee7] px-4 py-3 text-sm font-bold leading-6 text-[#706c66]">
          {error}
        </p>
      </PageCard>
    </JournalShell>
  )
}

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <p className="text-xs font-black uppercase tracking-[0.16em] text-[#706c66]">{eyebrow}</p>
      <h2 className="brand-display mt-1 text-[28px] font-black leading-tight text-[#22252e]">{title}</h2>
    </div>
  )
}
