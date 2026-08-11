import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { PageCard } from '../components/PageCard'
import { joinTask, listJoinedTasks, type Task } from '../lib/campusTasksApi'
import { createOrOpenMissionThread, listMissionParticipants } from '../lib/socialStorage'
import { awardEchoPointsForTask } from '../lib/tinySkinStore'
import { getMissionById } from '../services/missionService'

function toTask(mission: NonNullable<ReturnType<typeof getMissionById>>, joined: boolean, joinedAt?: string): Task {
  return {
    id: mission.id,
    title: mission.title,
    points: mission.reward,
    location: mission.location,
    buildingId: mission.buildingId,
    participants: mission.participants,
    joined,
    joinedAt,
  }
}

export function MissionDetailPage() {
  const navigate = useNavigate()
  const { missionId } = useParams()
  const [joinedVersion, setJoinedVersion] = useState(0)
  const joinedTasks = useMemo(() => listJoinedTasks(), [joinedVersion])
  const mission = missionId ? getMissionById(missionId) : null

  if (!mission) {
    return (
      <div className="mx-auto max-w-[820px] space-y-4">
        <Link className="inline-flex rounded-full bg-[#efe8df] px-4 py-2 text-sm font-black text-[#22252e]" to="/map">
          Back to Map
        </Link>
        <PageCard className="bg-[#fffaf1]/84">
          <h1 className="text-2xl font-black text-[#22252e]">Mission not found</h1>
          <p className="mt-3 text-sm font-bold leading-6 text-[#706c66]">
            This campus mission is not available anymore.
          </p>
        </PageCard>
      </div>
    )
  }

  const activeMission = mission
  const joinedTask = joinedTasks.find((task) => task.id === activeMission.id)
  const isJoined = Boolean(joinedTask)
  const participants = listMissionParticipants(activeMission.id)
  const task = toTask(activeMission, isJoined, joinedTask?.joinedAt)
  const howToSteps = (
    activeMission.howToSteps?.length
      ? activeMission.howToSteps
      : [
          `Take a short moment near ${activeMission.location}.`,
          'Notice one small thing connected to this mission.',
          'Record or share how it made you feel.',
        ]
  ).slice(0, 3)
  const tinyTip = activeMission.tinyTip ?? 'One small step is enough.'

  async function handleJoinMission() {
    if (isJoined) return
    await joinTask(activeMission.id)
    awardEchoPointsForTask(activeMission.id, activeMission.reward)
    setJoinedVersion((version) => version + 1)
    navigate(`/missions/${activeMission.id}`, { replace: true })
  }

  function openTeamChat() {
    if (!isJoined) return
    const thread = createOrOpenMissionThread(task)
    navigate(`/chat/thread/${thread.id}`)
  }

  return (
    <div className="mx-auto max-w-[820px] space-y-4 pb-6">
      <div className="sticky top-0 z-40 -mx-5 -mt-[calc(18px+env(safe-area-inset-top))] flex items-center justify-between gap-3 bg-[#f5f1ea]/96 px-5 pb-2 pt-[calc(env(safe-area-inset-top)+8px)] backdrop-blur-xl md:-mx-8 md:px-8">
        <Link className="flex h-10 w-10 items-center justify-center rounded-full bg-[#efe8df] text-[#22252e]" to="/map" aria-label="Back to map">
          <svg aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" viewBox="0 0 24 24">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </Link>
        <p className="truncate text-sm font-black text-[#22252e]">Mission Detail</p>
        <span className="h-10 w-10" aria-hidden="true" />
      </div>

      <PageCard className="bg-[#fffaf1]/88">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-[#706c66]">campus mission</p>
        <h1 className="brand-display mt-2 text-4xl font-black leading-tight text-[#22252e]">{activeMission.title}</h1>
        <p className="mt-3 text-sm font-black text-[#8f5f3e]">{activeMission.location}</p>
        <p className="mt-4 text-base font-semibold leading-8 text-[#3f4249]">{activeMission.description}</p>

        <div className="mt-5 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-[20px] bg-[#f4efe8] px-2 py-3">
            <p className="text-lg font-black text-[#22252e]">+{activeMission.reward}</p>
            <p className="text-[10px] font-black uppercase tracking-[0.12em] text-[#8b867e]">points</p>
          </div>
          <div className="rounded-[20px] bg-[#f4efe8] px-2 py-3">
            <p className="text-lg font-black text-[#22252e]">{isJoined ? 'Joined' : 'Open'}</p>
            <p className="text-[10px] font-black uppercase tracking-[0.12em] text-[#8b867e]">status</p>
          </div>
          <div className="rounded-[20px] bg-[#f4efe8] px-2 py-3">
            <p className="text-lg font-black text-[#22252e]">Soft</p>
            <p className="text-[10px] font-black uppercase tracking-[0.12em] text-[#8b867e]">pace</p>
          </div>
        </div>

      </PageCard>

      <PageCard className="bg-[#fbf8f3]/88">
        <p className="text-xs font-black uppercase tracking-[0.16em] text-[#8b867e]">how to do it</p>
        <ol className="mt-4 space-y-3">
          {howToSteps.map((step, index) => (
            <li className="flex gap-3 text-sm font-bold leading-6 text-[#3f4249]" key={step}>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#efe8df] text-xs font-black text-[#8f5f3e]">
                {index + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        <div className="mt-4 rounded-[22px] border border-[#3c3228]/[0.07] bg-[#f4efe8] p-4">
          <p className="text-[11px] font-black uppercase tracking-[0.14em] text-[#8b867e]">Tiny tip</p>
          <p className="mt-1 text-sm font-bold leading-6 text-[#3f4249]">{tinyTip}</p>
        </div>

        <button
          className={[
            'mt-5 min-h-12 w-full rounded-full px-5 text-sm font-black shadow-[0_12px_24px_rgba(34,37,46,.12)] transition hover:brightness-105',
            isJoined
              ? 'bg-[#22252e] text-white'
              : 'bg-[linear-gradient(135deg,#f7a25e,#ef754f)] text-[#22252e] shadow-[0_12px_24px_rgba(239,117,79,.18)]',
          ].join(' ')}
          onClick={isJoined ? openTeamChat : () => void handleJoinMission()}
          type="button"
        >
          {isJoined ? 'Team Chat' : 'Join Mission'}
        </button>
      </PageCard>

      <PageCard className="bg-[#fbf8f3]/86">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.16em] text-[#8b867e]">participants</p>
            <h2 className="mt-1 text-2xl font-black text-[#22252e]">People in this mission</h2>
          </div>
          <span className="rounded-full bg-[#efe8df] px-3 py-1 text-xs font-black text-[#706c66]">
            Real data only
          </span>
        </div>

        {participants.length ? (
          <div className="mt-4 space-y-2">
            {participants.map((participant) => (
              <article key={participant.id} className="rounded-[22px] border border-[#3c3228]/[0.07] bg-white/68 p-3">
                <h3 className="text-sm font-black text-[#22252e]">{participant.name}</h3>
                <p className="mt-1 text-xs font-bold text-[#706c66]">{participant.status}</p>
              </article>
            ))}
          </div>
        ) : (
          <p className="mt-4 rounded-[24px] border border-dashed border-[#3c3228]/[0.12] bg-white/58 p-5 text-sm font-bold leading-6 text-[#706c66]">
            Participant details will appear here when real users join this mission.
          </p>
        )}
      </PageCard>
    </div>
  )
}
