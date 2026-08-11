import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CapsuleMemoryList } from '../journal/CapsuleMemoryList'
import { MemoryArchiveCard } from '../journal/MemoryArchiveCard'
import { MissionMomentsCard } from '../journal/MissionMomentsCard'
import { MoodInsightCard } from '../journal/MoodInsightCard'
import { NextWeekSmallPlanCard } from '../journal/NextWeekSmallPlanCard'
import { RecommendedTinyMissions } from '../journal/RecommendedTinyMissions'
import { ReflectionPromptCard } from '../journal/ReflectionPromptCard'
import { TinyGrowthCard } from '../journal/TinyGrowthCard'
import { WeeklyFeelingCard } from '../journal/WeeklyFeelingCard'
import { PageCard } from '../PageCard'
import { TinyAvatar } from '../TinyAvatar'
import { getWeeklyJournalData, type JournalWeeklyData } from '../../lib/journalData'

export function JournalPanel() {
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
      <WeeklyFeelingCard journal={journal} />
      <MoodInsightCard journal={journal} />
      <CapsuleMemoryList journal={journal} />
      <MissionMomentsCard journal={journal} />
      <RecommendedTinyMissions journal={journal} />
      <NextWeekSmallPlanCard journal={journal} />
      <TinyGrowthCard journal={journal} />
      <ReflectionPromptCard journal={journal} />
      <MemoryArchiveCard journal={journal} />
      <JournalTruthNote journal={journal} />
    </JournalShell>
  )
}

function JournalShell({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto flex min-h-[calc(100vh-150px)] w-full max-w-[430px] flex-col gap-4 pt-1">{children}</div>
}

function EmptyJournalState() {
  return (
    <PageCard className="bg-[#fffaf3]/82 p-5 text-center">
      <TinyAvatar className="mx-auto" size="sm" />
      <h1 className="brand-display mt-4 text-4xl font-black text-[#22252e]">Your journal is quiet.</h1>
      <p className="mt-3 text-sm font-bold leading-6 text-[#706c66]">
        One small feeling is enough to begin your weekly reflection.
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

function JournalLoadingState() {
  return (
    <JournalShell>
      <PageCard className="bg-[#fffaf3]/82 p-5 text-center">
        <TinyAvatar className="mx-auto" size="sm" />
        <h1 className="brand-display mt-4 text-4xl font-black text-[#22252e]">Tiny is opening this week.</h1>
        <p className="mt-3 text-sm font-bold leading-6 text-[#706c66]">
          Gathering your saved capsules, campus moments, and Tiny growth.
        </p>
      </PageCard>
    </JournalShell>
  )
}

function JournalErrorState({ error }: { error: string }) {
  return (
    <JournalShell>
      <PageCard className="bg-[#fffaf3]/82 p-5 text-center">
        <TinyAvatar className="mx-auto" size="sm" />
        <h1 className="brand-display mt-4 text-4xl font-black text-[#22252e]">Journal could not load.</h1>
        <p className="mt-3 rounded-[22px] bg-[#f1eee7] px-4 py-3 text-sm font-bold leading-6 text-[#706c66]">
          {error}
        </p>
      </PageCard>
    </JournalShell>
  )
}

function JournalTruthNote({ journal }: { journal: JournalWeeklyData }) {
  const notes = [
    journal.unavailable.interactionsNotConnected
      ? 'Tiny is only using saved capsules, joined missions, and Tiny Looks right now. Interaction data is not connected yet.'
      : '',
  ].filter(Boolean)

  if (!notes.length) return null

  return (
    <section className="rounded-[24px] bg-[#fffaf3]/62 px-4 py-3">
      {notes.map((note) => (
        <p className="text-xs font-bold leading-5 text-[#8b8780]" key={note}>
          {note}
        </p>
      ))}
    </section>
  )
}
