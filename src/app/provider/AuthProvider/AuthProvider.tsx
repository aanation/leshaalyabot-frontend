import { type PropsWithChildren, useEffect, useMemo, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import WebApp from '@twa-dev/sdk'

import { authStore } from '@/shared/helpers'
import { useGetMe, loginWithTelegram } from '@/entities/Auth/api'
import { setOnSessionExpired } from '@/shared/api'
import { AuthContext } from './context'
import type { AuthContextValue } from './types'
import { authKeys } from '@/entities/Auth/api/consts'

type Props = PropsWithChildren<{
  initialContentReady?: boolean
}>

export const AuthProvider = ({
  children,
  initialContentReady = true,
}: Props) => {
  const qc = useQueryClient()

  const [accessToken, setAccessTokenState] = useState(
    authStore.getAccessToken(),
  )
  const [isInitializing, setIsInitializing] = useState(true)

  useEffect(
    () => authStore.subscribe(() => setAccessTokenState(authStore.getAccessToken())),
    [],
  )

  useEffect(() => {
    setOnSessionExpired(() => {
      qc.clear()
    })
  }, [qc])

  // Инициализация через Telegram
  useEffect(() => {
    // Разворачиваем приложение на всю высоту
    WebApp.expand()

    const initAuth = async () => {
      // Если токен уже есть, пропускаем инициализацию
      if (authStore.getAccessToken()) {
        setIsInitializing(false)
        return
      }

      try {
        // Получаем initData из Telegram
        const initData = WebApp.initData

        console.log('Telegram initData:', initData)

        if (!initData) {
          console.warn('No Telegram initData available')
          setIsInitializing(false)
          return
        }

        // Вызываем логин
        const response = await loginWithTelegram(initData)
        authStore.setAccessToken(response.accessToken)
      } catch (error) {
        console.error('Failed to login with Telegram:', error)
      } finally {
        setIsInitializing(false)
      }
    }

    initAuth()
  }, [])

  const profile = useGetMe()

  const isPending = profile.isFetching

  const logout = () => {
    authStore.setAccessToken(null)
    qc.clear()
  }

  const login = async (token: string) => {
    authStore.setAccessToken(token)
    await qc.invalidateQueries({ queryKey: authKeys.all })
  }

  const refreshMe = async () => {
    await qc.invalidateQueries({ queryKey: authKeys.all })
  }

  const value = useMemo<AuthContextValue>((): AuthContextValue => {
    // Показываем loading пока идет инициализация
    if (isInitializing || !initialContentReady) {
      return {
        isPending,
        status: 'loading',
        profile: null,
        login,
        logout,
        refreshMe,
      }
    }

    // Если нет токена, пользователь - гость
    if (!accessToken) {
      return {
        isPending,
        status: 'guest',
        profile: null,
        login,
        logout,
        refreshMe,
      }
    }

    // Если токен есть, но профиль загружается
    if (profile.isLoading) {
      return {
        isPending,
        status: 'loading',
        profile: null,
        login,
        logout,
        refreshMe,
      }
    }

    // Если ошибка при загрузке профиля
    if (profile.isError) {
      authStore.setAccessToken(null)
      qc.clear()
      return {
        isPending,
        status: 'guest',
        profile: null,
        login,
        logout,
        refreshMe,
      }
    }

    // Пользователь авторизован
    const profileData = profile.data!

    return {
      isPending,
      status: 'user',
      profile: profileData,
      login,
      logout,
      refreshMe,
    }
  }, [
    accessToken,
    profile.isLoading,
    profile.isError,
    profile.data,
    qc,
    isInitializing,
    initialContentReady,
    isPending,
  ])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
