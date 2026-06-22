import { getCurrentUser } from './auth'

const VISITOR_KEY = 'echomind_visitor_id'

export function getVisitorId() {
  const user = getCurrentUser()
  if (user) return user.id

  const existing = localStorage.getItem(VISITOR_KEY)
  if (existing) return existing

  const visitorId = crypto.randomUUID()
  localStorage.setItem(VISITOR_KEY, visitorId)
  return visitorId
}
