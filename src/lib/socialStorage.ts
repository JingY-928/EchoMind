import type { Task } from './campusTasksApi'
import type { ChatMessage, ChatThread, Contact, FriendRequest, MissionParticipant } from '../types/social'

export const CURRENT_USER_ID = 'local-user'
export const CURRENT_USER_NAME = 'You'
export const CURRENT_USER_AVATAR = ''

const THREADS_KEY = 'echomind.social.threads'
const MESSAGES_KEY = 'echomind.social.messages'
const FRIENDS_KEY = 'echomind.social.friends'
const FRIEND_REQUESTS_KEY = 'echomind.social.friendRequests'

export type MissionChatTask = Task

function readJson<T>(key: string, fallback: T): T {
  if (typeof localStorage === 'undefined') return fallback
  const raw = localStorage.getItem(key)
  if (!raw) return fallback

  try {
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function writeJson<T>(key: string, value: T) {
  if (typeof localStorage === 'undefined') return
  localStorage.setItem(key, JSON.stringify(value))
}

function uniqueThreads(threads: ChatThread[]) {
  const seen = new Set<string>()
  return threads.filter((thread) => {
    if (seen.has(thread.id)) return false
    seen.add(thread.id)
    return true
  })
}

function listMessagesByThread(): Record<string, ChatMessage[]> {
  return readJson<Record<string, ChatMessage[]>>(MESSAGES_KEY, {})
}

function saveMessagesByThread(messagesByThread: Record<string, ChatMessage[]>) {
  writeJson(MESSAGES_KEY, messagesByThread)
}

export function listChatThreads(): ChatThread[] {
  return uniqueThreads(readJson<ChatThread[]>(THREADS_KEY, []))
}

export function saveChatThreads(threads: ChatThread[]) {
  writeJson(THREADS_KEY, uniqueThreads(threads))
}

export function getChatThread(threadId: string): ChatThread | null {
  return listChatThreads().find((thread) => thread.id === threadId) ?? null
}

function upsertThread(thread: ChatThread) {
  const threads = listChatThreads()
  const nextThreads = threads.some((item) => item.id === thread.id)
    ? threads.map((item) => (item.id === thread.id ? { ...item, ...thread } : item))
    : [...threads, thread]
  saveChatThreads(nextThreads)
  return thread
}

export function createMissionThread(mission: MissionChatTask): ChatThread {
  const existing = getChatThread(`mission-group-${mission.id}`)
  if (existing) return existing

  return upsertThread({
    id: `mission-group-${mission.id}`,
    type: 'mission_group',
    title: mission.title,
    avatar: 'M',
    participantIds: [CURRENT_USER_ID],
    missionId: mission.id,
    missionTitle: mission.title,
    lastMessage: '',
    updatedAt: new Date().toISOString(),
    unreadCount: 0,
  })
}

export const createOrOpenMissionThread = createMissionThread

export function createMissionDmThread(participant: MissionParticipant, mission: MissionChatTask): ChatThread {
  const existing = getChatThread(`mission-dm-${mission.id}-${participant.id}`)
  if (existing) return existing

  return upsertThread({
    id: `mission-dm-${mission.id}-${participant.id}`,
    type: 'mission_dm',
    title: participant.name,
    avatar: participant.avatar,
    participantIds: [CURRENT_USER_ID, participant.id],
    missionId: mission.id,
    missionTitle: mission.title,
    lastMessage: '',
    updatedAt: new Date().toISOString(),
    unreadCount: 0,
  })
}

export const createOrOpenMissionDmThread = createMissionDmThread

export function createFriendThread(friend: Contact): ChatThread {
  const existing = getChatThread(`friend-${friend.id}`)
  if (existing) return existing

  return upsertThread({
    id: `friend-${friend.id}`,
    type: 'friend',
    title: friend.name,
    avatar: friend.avatar,
    participantIds: [CURRENT_USER_ID, friend.id],
    missionId: friend.sourceMissionId,
    missionTitle: friend.sourceMissionTitle,
    lastMessage: '',
    updatedAt: new Date().toISOString(),
    unreadCount: 0,
  })
}

export function listMessages(threadId: string): ChatMessage[] {
  return listMessagesByThread()[threadId] ?? []
}

export function sendMessage(threadId: string, text: string): ChatMessage {
  const trimmedText = text.trim()
  const message: ChatMessage = {
    id: `${threadId}-${Date.now()}`,
    threadId,
    senderId: CURRENT_USER_ID,
    senderName: CURRENT_USER_NAME,
    senderAvatar: CURRENT_USER_AVATAR || undefined,
    text: trimmedText,
    createdAt: new Date().toISOString(),
    type: 'text',
  }
  const messagesByThread = listMessagesByThread()
  saveMessagesByThread({
    ...messagesByThread,
    [threadId]: [...(messagesByThread[threadId] ?? []), message],
  })

  saveChatThreads(
    listChatThreads().map((thread) =>
      thread.id === threadId
        ? {
            ...thread,
            lastMessage: trimmedText,
            updatedAt: message.createdAt,
            unreadCount: 0,
          }
        : thread,
    ),
  )

  return message
}

export function listFriendRequests(): FriendRequest[] {
  return readJson<FriendRequest[]>(FRIEND_REQUESTS_KEY, [])
}

export function sendFriendRequest(user: MissionParticipant, mission: MissionChatTask): FriendRequest {
  const existing = listFriendRequests().find(
    (request) => request.fromUserId === user.id && request.sourceMissionId === mission.id && request.status === 'pending',
  )
  if (existing) return existing

  const request: FriendRequest = {
    id: `friend-request-${mission.id}-${user.id}-${Date.now()}`,
    fromUserId: user.id,
    fromName: user.name,
    fromAvatar: user.avatar,
    sourceMissionId: mission.id,
    sourceMissionTitle: mission.title,
    status: 'pending',
  }
  writeJson(FRIEND_REQUESTS_KEY, [...listFriendRequests(), request])
  return request
}

export function acceptFriendRequest(requestId: string) {
  const requests = listFriendRequests()
  const request = requests.find((item) => item.id === requestId)
  if (!request) return

  const friend: Contact = {
    id: request.fromUserId,
    name: request.fromName,
    avatar: request.fromAvatar,
    status: 'Friend from a campus mission.',
    relationshipStatus: 'friend',
    sourceMissionId: request.sourceMissionId,
    sourceMissionTitle: request.sourceMissionTitle,
  }

  const friends = listFriends()
  writeJson(
    FRIENDS_KEY,
    friends.some((item) => item.id === friend.id)
      ? friends.map((item) => (item.id === friend.id ? friend : item))
      : [...friends, friend],
  )
  writeJson(
    FRIEND_REQUESTS_KEY,
    requests.map((item) => (item.id === requestId ? { ...item, status: 'accepted' } : item)),
  )
}

export function ignoreFriendRequest(requestId: string) {
  writeJson(
    FRIEND_REQUESTS_KEY,
    listFriendRequests().map((request) => (request.id === requestId ? { ...request, status: 'ignored' } : request)),
  )
}

export function listFriends(): Contact[] {
  return readJson<Contact[]>(FRIENDS_KEY, [])
}

export function listMissionParticipants(_missionId: string): MissionParticipant[] {
  return []
}
