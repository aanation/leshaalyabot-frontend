import { lazy } from 'react'
import { ROUTES_DICTIONARY } from '@/shared/constants'
import type { Routes } from './types'

const LoadingPage = lazy(() => import('@/pages/LoadingPage'))
const WelcomePage = lazy(() => import('@/pages/WelcomePage'))
const DashboardPage = lazy(() => import('@/pages/DashboardPage'))
const TransactionsPage = lazy(() => import('@/pages/TransactionsPage'))

export const loadingPage = <LoadingPage />

export const publicRoutes: Routes = []

export const guestRoutes: Routes = [
  {
    caption: 'WelcomePage',
    title: 'Добро пожаловать',
    to: ROUTES_DICTIONARY.welcome,
    element: <WelcomePage />,
  },
]

export const privateRoutes: Routes = [
  {
    caption: 'DashboardPage',
    title: 'Дашборд',
    to: ROUTES_DICTIONARY.dashboard,
    element: <DashboardPage />,
  },
  {
    caption: 'TransactionsPage',
    title: 'Транзакции',
    to: ROUTES_DICTIONARY.transactions,
    element: <TransactionsPage />,
  },
]
