import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { get, post } from '@/shared/api'
import type { 
  ExpenseLimitsResponse, 
  LimitsFilters, 
  CreateExpenseLimitRequest,
  ExpenseLimitWithCategories 
} from '../types'

export const limitKeys = {
  all: ['limits'] as const,
  lists: () => [...limitKeys.all, 'list'] as const,
  list: (filters: Record<string, string | number | undefined>) => 
    [...limitKeys.lists(), filters] as const,
}

export const useGetLimits = (filters: LimitsFilters) => {
  return useQuery({
    queryKey: limitKeys.list(filters as Record<string, string | number | undefined>),
    queryFn: () => {
      const params = new URLSearchParams()
      
      if (filters.accountId) params.append('accountId', filters.accountId)
      if (filters.date) params.append('date', filters.date)
      if (filters.page) params.append('page', filters.page.toString())
      if (filters.limit) params.append('limit', filters.limit.toString())
      
      const queryString = params.toString()
      const url = queryString ? `/expense-limits?${queryString}` : '/expense-limits'
      
      return get<ExpenseLimitsResponse>(url)
    },
  })
}

export const useCreateLimit = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateExpenseLimitRequest) => {
      return post<CreateExpenseLimitRequest, ExpenseLimitWithCategories>('/expense-limits', { data })
    },
    onSuccess: () => {
      // Инвалидируем все запросы лимитов для обновления списка
      queryClient.invalidateQueries({ queryKey: limitKeys.lists() })
    },
  })
}
