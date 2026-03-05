import type { Category } from '../Transaction/types'

export interface CategoryExpenseAnalytics {
  category: Category | null
  total: number
  percent: number
}

export interface ExpensesAnalyticsResponse {
  expensesAnalytics: CategoryExpenseAnalytics[]
  totalExpenses: number
  totalTopups: number
  totalCorrections: number
  balance: number
}

export interface AnalyticsFilters {
  startDate?: string
  endDate?: string
  accountId?: string
}
