import type { User } from '@/entities/Auth'

export type AuthStatus = 'loading' | 'guest' | 'user'

export interface AuthContextValue {
  isPending: boolean
  status: AuthStatus
  profile: User | null
  login: (accessToken: string) => Promise<void>
  logout: () => void
  refreshMe: () => Promise<void>
}
