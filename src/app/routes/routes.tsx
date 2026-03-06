import { lazy } from 'react'
import { ROUTES_DICTIONARY } from '@/shared/constants'
import type { Routes } from './types'

const LoadingPage = lazy(() => import('@/pages/LoadingPage'))
const WelcomePage = lazy(() => import('@/pages/WelcomePage'))
const DashboardPage = lazy(() => import('@/pages/DashboardPage'))
const TransactionsPage = lazy(() => import('@/pages/TransactionsPage'))
const LimitsPage = lazy(() => import('@/pages/LimitsPage'))
const CreateLimitPage = lazy(() => import('@/pages/CreateLimitPage'))
const EditLimitPage = lazy(() => import('@/pages/EditLimitPage'))
const LimitStatusPage = lazy(() => import('@/pages/LimitStatusPage'))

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
    title: 'Аналитика',
    to: ROUTES_DICTIONARY.dashboard,
    element: <DashboardPage />,
  },
  {
    caption: 'TransactionsPage',
    title: 'Транзакции',
    to: ROUTES_DICTIONARY.transactions,
    element: <TransactionsPage />,
  },
  {
    caption: 'LimitsPage',
    title: 'Лимиты',
    to: ROUTES_DICTIONARY.limits,
    element: <LimitsPage />,
  },
  {
    caption: 'CreateLimitPage',
    title: 'Создание лимита',
    to: ROUTES_DICTIONARY.createLimit,
    element: <CreateLimitPage />,
    layoutProps: {
      showBackButton: true,
    },
  },
  {
    caption: 'EditLimitPage',
    title: 'Редактирование лимита',
    to: ROUTES_DICTIONARY.editLimit,
    element: <EditLimitPage />,
    layoutProps: {
      showBackButton: true,
    },
  },
  {
    caption: 'LimitStatusPage',
    title: 'Статус лимита расходов',
    to: ROUTES_DICTIONARY.limitStatus,
    element: <LimitStatusPage />,
    layoutProps: {
      showBackButton: true,
    },
  },
]
