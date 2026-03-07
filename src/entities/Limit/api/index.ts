import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { get, post, patch, del } from '@/shared/api'
import type { 
  ExpenseLimitsResponse, 
  LimitsFilters, 
  CreateExpenseLimitRequest,
  UpdateExpenseLimitRequest,
  ExpenseLimitWithCategories,
  ExpenseLimitStatusResponse,
  ExpenseLimitStatusListResponse
} from '../types'

export const limitKeys = {
  all: ['limits'] as const,
  lists: () => [...limitKeys.all, 'list'] as const,
  list: (filters: Record<string, string | number | undefined>) => 
    [...limitKeys.lists(), filters] as const,
  details: () => [...limitKeys.all, 'detail'] as const,
  detail: (id: string) => [...limitKeys.details(), id] as const,
  statuses: () => [...limitKeys.all, 'statuses'] as const,
  statusList: (filters: Record<string, string | number | undefined>) => 
    [...limitKeys.statuses(), filters] as const,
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

export const useGetLimit = (id: string) => {
  return useQuery({
    queryKey: limitKeys.detail(id),
    queryFn: () => get<ExpenseLimitWithCategories>(`/expense-limits/${id}`),
    enabled: !!id,
  })
}

export const useUpdateLimit = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateExpenseLimitRequest }) => {
      return patch<UpdateExpenseLimitRequest, ExpenseLimitWithCategories>(`/expense-limits/${id}`, data)
    },
    onSuccess: (_, variables) => {
      // Инвалидируем списки и конкретный лимит
      queryClient.invalidateQueries({ queryKey: limitKeys.lists() })
      queryClient.invalidateQueries({ queryKey: limitKeys.detail(variables.id) })
    },
  })
}

export const useDeleteLimit = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => {
      return del(`/expense-limits/${id}`)
    },
    onSuccess: () => {
      // Инвалидируем список лимитов
      queryClient.invalidateQueries({ queryKey: limitKeys.lists() })
    },
  })
}

export const useGetLimitStatus = (id: string) => {
  return useQuery({
    queryKey: [...limitKeys.detail(id), 'status'],
    queryFn: () => get<ExpenseLimitStatusResponse>(`/expense-limits/${id}/status`),
    enabled: !!id,
  })
}

export const useGetLimitsStatuses = (filters: LimitsFilters) => {
  return useQuery({
    queryKey: limitKeys.statusList(filters as Record<string, string | number | undefined>),
    queryFn: () => {
      const params = new URLSearchParams()
      
      if (filters.accountId) params.append('accountId', filters.accountId)
      if (filters.date) params.append('date', filters.date)
      if (filters.page) params.append('page', filters.page.toString())
      if (filters.limit) params.append('limit', filters.limit.toString())
      
      const queryString = params.toString()
      const url = queryString ? `/expense-limits/status?${queryString}` : '/expense-limits/status'
      
      return get<ExpenseLimitStatusListResponse>(url)
    },
  })
}
