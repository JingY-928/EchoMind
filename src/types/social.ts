export type RelationshipStatus = 'stranger' | 'mission_contact' | 'pending_friend' | 'friend' | 'blocked'

export type Contact = {
  id: string
  name: string
  avatar: string
  status: string
  relationshipStatus: RelationshipStatus
  sourceMissionId?: string
  sourceMissionTitle?: string
}

export type ChatThreadType = 'friend' | 'mission_dm' | 'mission_group' | 'system'

export type ChatThread = {
  id: string
  type: ChatThreadType
  title: string
  avatar?: string
  participantIds: string[]
  missionId?: string
  missionTitle?: string
  lastMessage: string
  updatedAt: string
  unreadCount: number
}

export type ChatMessage = {
  id: string
  threadId: string
  senderId: string
  senderName: string
  senderAvatar?: string
  text: string
  createdAt: string
  type: 'text' | 'system'
}

export type FriendRequest = {
  id: string
  fromUserId: string
  fromName: string
  fromAvatar: string
  sourceMissionId?: string
  sourceMissionTitle?: string
  status: 'pending' | 'accepted' | 'ignored'
}

export type MissionParticipant = {
  id: string
  name: string
  avatar: string
  status: string
  relationshipStatus: RelationshipStatus
  sourceMissionId?: string
  sourceMissionTitle?: string
}
