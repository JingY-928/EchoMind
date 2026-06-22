import { apiFetchJson } from './api'

type AuthResponse = {
  token: string
  user: {
    id: string
    username: string
  }
}

const TOKEN_KEY = 'echomind_token'
const USER_KEY = 'echomind_user'

async function authRequest(path: string, username: string, password: string) {
  const authData = await apiFetchJson<AuthResponse>(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  })

  if (!authData || !('token' in authData)) {
    throw new Error('The API response was not valid. Please try again.')
  }

  localStorage.setItem(TOKEN_KEY, authData.token)
  localStorage.setItem(USER_KEY, JSON.stringify(authData.user))
  return authData
}

export function login(username: string, password: string) {
  return authRequest('/api/public/auth/login', username, password)
}

export function register(username: string, password: string) {
  return authRequest('/api/public/auth/register', username, password)
}

export function getCurrentUser() {
  const raw = localStorage.getItem(USER_KEY)
  if (!raw) return null

  try {
    return JSON.parse(raw) as AuthResponse['user']
  } catch {
    return null
  }
}

export function getAuthToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}
