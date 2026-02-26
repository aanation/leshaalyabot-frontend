import { useQuery } from '@tanstack/react-query'
import { get, post } from '@/shared/api'
import type { User, LoginRequest, LoginResponse } from '../types'
import { authKeys } from './consts'

export const useGetMe = () => {
  return useQuery({
    queryKey: authKeys.me(),
    queryFn: () => get<User>('/api/users/me'),
    enabled: true,
  })
}

export const loginWithTelegram = async (initData: string) => {
  return post<LoginRequest, LoginResponse>('/api/login', {
    data: { initData },
  })
}
