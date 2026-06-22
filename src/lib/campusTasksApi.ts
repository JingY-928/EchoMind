import { buildingMissions } from '../data/dynamicMissions'

export type Task = {
  id: string
  title: string
  points: number
  location: string
  buildingId: string
  participants: number
  joined: boolean
  joinedAt?: string
}

const JOINED_TASKS_KEY = 'echomind_joined_campus_tasks'
const JOINED_TASK_META_KEY = 'echomind_joined_campus_task_meta'

const taskSeed: Task[] = Object.values(buildingMissions).flatMap((missions) =>
  missions.map((mission) => ({
    id: mission.id,
    title: mission.title,
    points: mission.reward,
    location: mission.location,
    buildingId: mission.buildingId,
    participants: mission.participants,
    joined: false,
  })),
)

function getJoinedTaskIds() {
  const raw = localStorage.getItem(JOINED_TASKS_KEY)
  if (!raw) return new Set<string>()

  try {
    const parsed = JSON.parse(raw) as string[]
    return new Set(parsed)
  } catch {
    return new Set<string>()
  }
}

function saveJoinedTaskIds(taskIds: Set<string>) {
  localStorage.setItem(JOINED_TASKS_KEY, JSON.stringify([...taskIds]))
}

function getJoinedTaskMeta() {
  const raw = localStorage.getItem(JOINED_TASK_META_KEY)
  if (!raw) return {}

  try {
    return JSON.parse(raw) as Record<string, { joinedAt?: string }>
  } catch {
    return {}
  }
}

function saveJoinedTaskMeta(meta: Record<string, { joinedAt?: string }>) {
  localStorage.setItem(JOINED_TASK_META_KEY, JSON.stringify(meta))
}

function withJoinedState(task: Task, joinedTaskIds: Set<string>): Task {
  const joined = joinedTaskIds.has(task.id)
  const joinedMeta = getJoinedTaskMeta()

  return {
    ...task,
    joined,
    joinedAt: joined ? joinedMeta[task.id]?.joinedAt : undefined,
    participants: joined ? task.participants + 1 : task.participants,
  }
}

export async function getTasksByBuilding(buildingId: string): Promise<Task[]> {
  const joinedTaskIds = getJoinedTaskIds()
  return taskSeed
    .filter((task) => task.buildingId === buildingId)
    .map((task) => withJoinedState(task, joinedTaskIds))
}

export function listJoinedTasks(): Task[] {
  const joinedTaskIds = getJoinedTaskIds()
  return taskSeed.filter((task) => joinedTaskIds.has(task.id)).map((task) => withJoinedState(task, joinedTaskIds))
}

export async function joinTask(taskId: string): Promise<void> {
  const joinedTaskIds = getJoinedTaskIds()
  const joinedMeta = getJoinedTaskMeta()
  joinedTaskIds.add(taskId)
  joinedMeta[taskId] = joinedMeta[taskId] ?? { joinedAt: new Date().toISOString() }
  saveJoinedTaskIds(joinedTaskIds)
  saveJoinedTaskMeta(joinedMeta)
}
