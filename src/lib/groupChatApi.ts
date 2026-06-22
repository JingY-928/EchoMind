import { apiFetchJson, getApiUrl } from './api'
import { getAuthToken } from './auth'

export type GroupChatMessage = {
  id: string
  groupId: string
  senderId: string
  senderName: string
  messageText: string
  avatarUrl: string
  timestamp: number
}

export type GroupChatTask = {
  groupId: string
  taskNumber: number
  taskText: string
}

function authHeaders() {
  const token = getAuthToken()

  if (!token) {
    throw new Error('Log in before using group chat.')
  }

  return {
    Authorization: `Bearer ${token}`,
  }
}

export async function listGroupMessages(groupId: string) {
  const data = await apiFetchJson<{ messages: GroupChatMessage[] }>(
    `/api/public/group-chat/${encodeURIComponent(groupId)}/messages`,
  )
  return data.messages
}

export async function sendGroupMessage(groupId: string, messageText: string) {
  const data = await apiFetchJson<{ message: GroupChatMessage }>(
    `/api/public/group-chat/${encodeURIComponent(groupId)}/messages`,
    {
      method: 'POST',
      headers: {
        ...authHeaders(),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ messageText }),
    },
  )
  return data.message
}

export async function getGroupTask(groupId: string) {
  const data = await apiFetchJson<{ task: GroupChatTask | null }>(
    `/api/public/group-chat/${encodeURIComponent(groupId)}/task`,
  )
  return data.task
}

export async function saveGroupTask(groupId: string, task: Omit<GroupChatTask, 'groupId'>) {
  const data = await apiFetchJson<{ task: GroupChatTask }>(
    `/api/public/group-chat/${encodeURIComponent(groupId)}/task`,
    {
      method: 'POST',
      headers: {
        ...authHeaders(),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(task),
    },
  )
  return data.task
}

export function createGroupMessageStream(groupId: string, since = 0) {
  const url = getApiUrl(
    `/api/public/group-chat/${encodeURIComponent(groupId)}/events?since=${encodeURIComponent(String(since))}`,
  )
  return new EventSource(url)
}
