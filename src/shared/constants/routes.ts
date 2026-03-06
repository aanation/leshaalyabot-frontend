export const ROUTES_DICTIONARY = {
  dashboard: '/',
  transactions: '/transactions',
  limits: '/limits',
  createLimit: '/limits/create',
  editLimit: '/limits/:id/edit',
  welcome: '/welcome',
} as const

export const DEFAULT_ROUTE = ROUTES_DICTIONARY.welcome
export const PRIVATE_DEFAULT_ROUTE = ROUTES_DICTIONARY.dashboard
