import { useQuery } from '@tanstack/react-query'
import { get } from '@/shared/api'
import type { TransactionsResponse, TransactionsFilters, CategoriesResponse } from '../types'
import { transactionKeys } from './consts'

export const useGetTransactions = (filters?: TransactionsFilters) => {
  return useQuery({
    queryKey: transactionKeys.list(filters as Record<string, string | number | undefined>),
    queryFn: () => {
      const params = new URLSearchParams()
      
      if (filters?.startDate) params.append('startDate', filters.startDate)
      if (filters?.endDate) params.append('endDate', filters.endDate)
      if (filters?.page) params.append('page', filters.page.toString())
      if (filters?.limit) params.append('limit', filters.limit.toString())
      
      const queryString = params.toString()
      const url = queryString ? `/transactions?${queryString}` : '/transactions'
      
      return get<TransactionsResponse>(url)
    },
  })
}

export const useGetCategories = () => {
  return useQuery({
    queryKey: transactionKeys.categories(),
    queryFn: () => get<CategoriesResponse>('/categories'),
  })
}
