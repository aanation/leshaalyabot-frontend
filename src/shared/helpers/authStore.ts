import { ACCESS_TOKEN_KEY } from '@/shared/constants'

type Listener = () => void

let accessToken: string | null = localStorage.getItem(ACCESS_TOKEN_KEY)

const listeners = new Set<Listener>()

export const authStore = {
  getAccessToken(): string | null {
    return accessToken ?? null
  },
  setAccessToken(next: string | null) {
    if (next) {
      accessToken = next
      localStorage.setItem(ACCESS_TOKEN_KEY, accessToken)
    } else {
      accessToken = null
      localStorage.removeItem(ACCESS_TOKEN_KEY)
    }
    listeners.forEach((listener) => listener())
  },
  subscribe(listener: Listener) {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  },
}
