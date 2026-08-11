import { listJoinedTasks, type Task } from './campusTasksApi'
import { listCapsules, type SavedCapsule } from './capsulesApi'
import { buildingMissions, type Mission } from '../data/dynamicMissions'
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

export type JournalRecommendedMission = {
  id: string
  title: string
  description: string
  location: string
  rewardPoints: number
  reason: string
}

export type JournalWeeklyData = {
  dateRange: string
  capsuleCount: number
  textCapsuleCount: number
  voiceCapsuleCount: number
  capsuleMemories: SavedCapsule[]
  dominantMoods: string[]
  moodTimeline: JournalMoodDay[]
  moodInsight: string
  placePattern: string
  timePattern: string
  mostActiveRecordingDay: JournalMoodDay | null
  mostRecordedPlace: string | null
  moodSummary: string
  recommendedMissions: JournalRecommendedMission[]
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

function topEntry(counts: Record<string, number>) {
  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0] ?? null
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

function getMostActiveRecordingDay(timeline: JournalMoodDay[]) {
  const activeDays = timeline.filter((day) => day.count > 0)
  if (!activeDays.length) return null
  return [...activeDays].sort((a, b) => b.count - a.count)[0]
}

function getTimeBucket(dateString: string) {
  const hour = new Date(dateString).getHours()
  if (hour < 6) return 'late night'
  if (hour < 12) return 'morning'
  if (hour < 18) return 'afternoon'
  return 'evening'
}

function getMoodSummary(capsules: SavedCapsule[], dominantMoods: string[]) {
  if (!capsules.length) {
    return 'No journal data yet. Record a capsule to start your weekly reflection.'
  }

  const moodPhrase = dominantMoods.length ? dominantMoods.join(', ') : 'your recorded feelings'
  return `Tiny found ${capsules.length} real capsule${capsules.length === 1 ? '' : 's'} from this week. ${moodPhrase} showed up most often, so this reflection is based on what you actually recorded.`
}

function getMoodInsight(capsules: SavedCapsule[], dominantMoods: string[]) {
  if (!capsules.length) {
    return 'There is not enough recorded mood data for a weekly pattern yet. One small capsule can start the story.'
  }

  const primaryMood = dominantMoods[0] ?? 'your feelings'
  const voiceCount = capsules.filter((capsule) => capsule.audioDurationSeconds > 0).length
  const voicePhrase = voiceCount
    ? `${voiceCount} of them were voice capsules, so your week includes feelings you spoke out loud.`
    : 'This week was mostly written capsules, so the pattern comes from short notes.'

  return `${primaryMood} appeared most often this week. This is only a gentle observation from your saved capsules, not a diagnosis. ${voicePhrase}`
}

function getPlacePattern(capsules: SavedCapsule[], mostRecordedPlace: string | null) {
  if (!capsules.length) return 'No place pattern yet. Your campus trail will appear after you save more capsules.'
  if (!mostRecordedPlace) return 'Your feelings were recorded across campus, but no single place stood out yet.'

  const placeCapsules = capsules.filter((capsule) => capsule.locationName === mostRecordedPlace)
  const placeMoods = topKeys(countBy(placeCapsules, (capsule) => capsule.emotion), 2)
  const moodPhrase = placeMoods.length ? ` It often held ${placeMoods.join(' and ')}.` : ''

  return `${mostRecordedPlace} showed up most in your saved capsules.${moodPhrase}`
}

function getTimePattern(capsules: SavedCapsule[], mostActiveDay: JournalMoodDay | null) {
  if (!capsules.length) return 'No time pattern yet. Tiny will notice recording rhythms once the week has more entries.'

  const timeEntry = topEntry(countBy(capsules, (capsule) => getTimeBucket(capsule.createdAt)))
  const timePhrase = timeEntry ? `You tended to record in the ${timeEntry[0]}.` : 'No clear time window stood out.'
  const dayPhrase = mostActiveDay
    ? ` ${mostActiveDay.day} was your most active recording day with ${mostActiveDay.count} capsule${mostActiveDay.count === 1 ? '' : 's'}.`
    : ''

  return `${timePhrase}${dayPhrase}`
}

function scoreMissionForMoods(mission: Mission, moods: string[]) {
  const text = `${mission.title} ${mission.description}`.toLowerCase()
  const moodSet = new Set(moods)
  let score = 0

  if (moodSet.has('Anxious') || moodSet.has('Stressed')) {
    if (/breathing|grounding|pause|reset|slow|quiet|window/.test(text)) score += 5
    if (/encouragement|goal/.test(text)) score += 2
  }

  if (moodSet.has('Sad') || moodSet.has('Homesick')) {
    if (/kind|comfort|memory|friend|check-in|snack/.test(text)) score += 5
    if (/light|corner/.test(text)) score += 2
  }

  if (moodSet.has('Regretful') || moodSet.has('Hard to name')) {
    if (/soft|reset|name|memory|goal/.test(text)) score += 5
    if (/walk|corner/.test(text)) score += 2
  }

  if (moodSet.has('Calm') || moodSet.has('Happy')) {
    if (/light|memory|share|walk|encouragement/.test(text)) score += 4
  }

  return score
}

function getMissionReason(moods: string[], mission: Mission) {
  const primaryMood = moods[0]
  if (primaryMood === 'Anxious' || primaryMood === 'Stressed') {
    return 'A grounding mission may fit a week that asked for steadier breathing.'
  }
  if (primaryMood === 'Sad' || primaryMood === 'Homesick') {
    return 'A quiet connection mission may help the week feel less alone.'
  }
  if (primaryMood === 'Regretful' || primaryMood === 'Hard to name') {
    return 'A soft reset mission gives the feeling somewhere gentle to land.'
  }
  if (primaryMood === 'Calm' || primaryMood === 'Happy') {
    return 'A memory-keeping mission can help you save the good part of the week.'
  }

  return `${mission.location} is a gentle place to start with one small action.`
}

function getRecommendedMissions(dominantMoods: string[], joinedMissions: JournalJoinedMission[]) {
  const joinedIds = new Set(joinedMissions.map((mission) => mission.id))
  const allMissions = Object.values(buildingMissions).flat()
  const candidates = allMissions.filter((mission) => !joinedIds.has(mission.id))
  const scoredMissions = candidates
    .map((mission) => ({ mission, score: scoreMissionForMoods(mission, dominantMoods) }))
    .sort((a, b) => b.score - a.score || b.mission.reward - a.mission.reward)

  const recommended = (scoredMissions.some((item) => item.score > 0) ? scoredMissions : scoredMissions.slice().sort((a, b) => b.mission.participants - a.mission.participants))
    .slice(0, 3)
    .map(({ mission }) => ({
      id: mission.id,
      title: mission.title,
      description: mission.description,
      location: mission.location,
      rewardPoints: mission.reward,
      reason: getMissionReason(dominantMoods, mission),
    }))

  return recommended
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
  const weeklyCapsules = capsules
    .filter((capsule) => isWithinRange(capsule.createdAt, start, end))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  const moodCounts = countBy(weeklyCapsules, (capsule) => capsule.emotion)
  const dominantMoods = topKeys(moodCounts, 3)
  const locationCounts = countBy(weeklyCapsules, (capsule) => capsule.locationName)
  const moodTimeline = getMoodTimeline(weeklyCapsules, start)
  const mostActiveRecordingDay = getMostActiveRecordingDay(moodTimeline)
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
    capsuleMemories: weeklyCapsules.slice(0, 5),
    dominantMoods,
    moodTimeline,
    moodInsight: getMoodInsight(weeklyCapsules, dominantMoods),
    placePattern: getPlacePattern(weeklyCapsules, topKeys(locationCounts, 1)[0] ?? null),
    timePattern: getTimePattern(weeklyCapsules, mostActiveRecordingDay),
    mostActiveRecordingDay,
    mostRecordedPlace: topKeys(locationCounts, 1)[0] ?? null,
    moodSummary: getMoodSummary(weeklyCapsules, dominantMoods),
    recommendedMissions: getRecommendedMissions(dominantMoods, joinedMissions),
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
