import { lazy } from 'react'
import { ROUTES_DICTIONARY } from '@/shared/constants'
import type { Routes } from './types'

const LoadingPage = lazy(() => import('@/pages/LoadingPage'))
const WelcomePage = lazy(() => import('@/pages/WelcomePage'))
const HomePage = lazy(() => import('@/pages/HomePage'))

export const loadingPage = <LoadingPage />

export const publicRoutes: Routes = []

export const guestRoutes: Routes = [
  {
    caption: 'WelcomePage',
    to: ROUTES_DICTIONARY.welcome,
    element: <WelcomePage />,
  },
]

export const privateRoutes: Routes = [
  {
    caption: 'HomePage',
    to: ROUTES_DICTIONARY.home,
    element: <HomePage />,
  },
]
