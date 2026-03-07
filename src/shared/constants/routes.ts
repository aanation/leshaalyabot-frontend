export const ROUTES_DICTIONARY = {
  limits: '/',
  analytics: '/analytics',
  transactions: '/transactions',
  limitsManagement: '/limits/management',
  createLimit: '/limits/create',
  editLimit: '/limits/:id/edit',
  limitStatus: '/limits/:id/status',
  welcome: '/welcome',
} as const

export const DEFAULT_ROUTE = ROUTES_DICTIONARY.welcome
export const PRIVATE_DEFAULT_ROUTE = ROUTES_DICTIONARY.limits
