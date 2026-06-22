import { listJoinedTasks, type Task } from './campusTasksApi'
import { listCapsules, type SavedCapsule } from './capsulesApi'
import { tinySkins } from '../data/tinySkins'
import { getTinySkinState } from './tinySkinStore'
import type { EmotionTag } from '../types/echo'

export type JournalMoodDay = {
  day: string
  date: string
  mood: string | null
  symbol: string
  count: number
}

export type JournalJoinedMission = {
  id: string
  title: string
  location: string
  rewardPoints: number
  joinedAt: string | null
}

export type JournalUnavailableFlags = {
  interactionsNotConnected: boolean
  missionCompletionNotConnected: boolean
  tinyGrowthRulesNotConnected: boolean
}

export type JournalWeeklyData = {
  dateRange: string
  capsuleCount: number
  textCapsuleCount: number
  voiceCapsuleCount: number
  dominantMoods: string[]
  moodTimeline: JournalMoodDay[]
  mostRecordedPlace: string | null
  moodSummary: string
  unlockedSkins: string[]
  skinPoints: number
  estimatedTinyGrowthProgress: number
  joinedMissions: JournalJoinedMission[]
  joinedMissionPoints: number
  unavailable: JournalUnavailableFlags
}

const moodSymbols: Record<EmotionTag, string> = {
  Anxious: '😟',
  Sad: '🌧️',
  Stressed: '😣',
  Homesick: '🏠',
  Calm: '🙂',
  Happy: '😊',
  Regretful: '🌙',
  'Hard to name': '·',
}

const dayFormatter = new Intl.DateTimeFormat('en-US', { weekday: 'short' })
const shortDateFormatter = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' })

function getWeekWindow() {
  const end = new Date()
  end.setHours(23, 59, 59, 999)

  const start = new Date(end)
  start.setDate(end.getDate() - 6)
  start.setHours(0, 0, 0, 0)

  return { start, end }
}

function isWithinRange(dateString: string, start: Date, end: Date) {
  const date = new Date(dateString)
  return date >= start && date <= end
}

function formatDateRange(start: Date, end: Date) {
  return `${shortDateFormatter.format(start)} - ${shortDateFormatter.format(end)}`
}

function countBy<T>(items: T[], getKey: (item: T) => string) {
  return items.reduce<Record<string, number>>((counts, item) => {
    const key = getKey(item)
    counts[key] = (counts[key] ?? 0) + 1
    return counts
  }, {})
}

function topKeys(counts: Record<string, number>, limit: number) {
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([key]) => key)
}

function getMoodTimeline(capsules: SavedCapsule[], start: Date): JournalMoodDay[] {
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(start)
    date.setDate(start.getDate() + index)
    const dateKey = date.toDateString()
    const dayCapsules = capsules.filter((capsule) => new Date(capsule.createdAt).toDateString() === dateKey)
    const mood = topKeys(countBy(dayCapsules, (capsule) => capsule.emotion), 1)[0] ?? null

    return {
      day: dayFormatter.format(date),
      date: shortDateFormatter.format(date),
      mood,
      symbol: mood && mood in moodSymbols ? moodSymbols[mood as EmotionTag] : '·',
      count: dayCapsules.length,
    }
  })
}

function getMoodSummary(capsules: SavedCapsule[], dominantMoods: string[]) {
  if (!capsules.length) {
    return 'No journal data yet. Record a capsule to start your weekly reflection.'
  }

  const moodPhrase = dominantMoods.length ? dominantMoods.join(', ') : 'your recorded feelings'
  return `Tiny found ${capsules.length} real capsule${capsules.length === 1 ? '' : 's'} from this week. ${moodPhrase} showed up most often, so this reflection is based on what you actually recorded.`
}

function toJoinedMission(task: Task): JournalJoinedMission {
  return {
    id: task.id,
    title: task.title,
    location: task.location,
    rewardPoints: task.points,
    joinedAt: task.joinedAt ?? null,
  }
}

export async function getWeeklyJournalData(): Promise<JournalWeeklyData> {
  const { start, end } = getWeekWindow()
  const capsules = await listCapsules().catch(() => [])
  const weeklyCapsules = capsules.filter((capsule) => isWithinRange(capsule.createdAt, start, end))
  const moodCounts = countBy(weeklyCapsules, (capsule) => capsule.emotion)
  const dominantMoods = topKeys(moodCounts, 3)
  const locationCounts = countBy(weeklyCapsules, (capsule) => capsule.locationName)
  const joinedMissions = listJoinedTasks().map(toJoinedMission)
  const joinedMissionPoints = joinedMissions.reduce((total, mission) => total + mission.rewardPoints, 0)
  const skinState = getTinySkinState()
  const unlockedSkins = tinySkins
    .filter((skin) => skinState.ownedSkinIds.includes(skin.id))
    .map((skin) => skin.name)

  return {
    dateRange: formatDateRange(start, end),
    capsuleCount: weeklyCapsules.length,
    textCapsuleCount: weeklyCapsules.filter((capsule) => capsule.audioDurationSeconds <= 0).length,
    voiceCapsuleCount: weeklyCapsules.filter((capsule) => capsule.audioDurationSeconds > 0).length,
    dominantMoods,
    moodTimeline: getMoodTimeline(weeklyCapsules, start),
    mostRecordedPlace: topKeys(locationCounts, 1)[0] ?? null,
    moodSummary: getMoodSummary(weeklyCapsules, dominantMoods),
    unlockedSkins,
    skinPoints: skinState.echoPoints,
    estimatedTinyGrowthProgress: Math.min(100, Math.round((skinState.echoPoints / 600) * 100)),
    joinedMissions,
    joinedMissionPoints,
    unavailable: {
      interactionsNotConnected: true,
      missionCompletionNotConnected: true,
      tinyGrowthRulesNotConnected: true,
    },
  }
}
