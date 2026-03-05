import { useQuery } from '@tanstack/react-query'
import { get } from '@/shared/api'
import type { ExpensesAnalyticsResponse, AnalyticsFilters } from '../types'

export const useGetExpensesAnalytics = (filters: AnalyticsFilters) => {
  return useQuery<ExpensesAnalyticsResponse>({
    queryKey: ['analytics', 'expenses', filters],
    queryFn: () => {
      const params = new URLSearchParams()
      if (filters.startDate) params.append('startDate', filters.startDate)
      if (filters.endDate) params.append('endDate', filters.endDate)
      if (filters.accountId) params.append('accountId', filters.accountId)

      const queryString = params.toString()
      const url = queryString ? `/analytics/expenses?${queryString}` : '/analytics/expenses'

      return get<ExpensesAnalyticsResponse>(url)
    },
  })
}
