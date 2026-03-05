import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { get, patch, del } from '@/shared/api'
import type {
  TransactionsResponse,
  TransactionsFilters,
  CategoriesResponse,
  AccountsResponse,
  UpdateTransactionRequest,
  SuccessResponse,
} from '../types'
import { transactionKeys } from './consts'

export const useGetTransactions = (filters?: TransactionsFilters) => {
  return useQuery({
    queryKey: transactionKeys.list(filters as Record<string, string | number | undefined>),
    queryFn: () => {
      const params = new URLSearchParams()
      
      if (filters?.startDate) params.append('startDate', filters.startDate)
      if (filters?.endDate) params.append('endDate', filters.endDate)
      if (filters?.accountId) params.append('accountId', filters.accountId)
      if (filters?.categoryId !== undefined) {
        // Для categoryId нужно передавать null как 'null', а не пропускать
        params.append('categoryId', filters.categoryId === null ? 'null' : filters.categoryId)
      }
      if (filters?.type) params.append('type', filters.type)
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

export const useGetAccounts = () => {
  return useQuery({
    queryKey: transactionKeys.accounts(),
    queryFn: () => get<AccountsResponse>('/accounts'),
  })
}

export const useUpdateTransaction = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateTransactionRequest }) =>
      patch<SuccessResponse>(`/transactions/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: transactionKeys.all })
    },
  })
}

export const useDeleteTransaction = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: (id: string) => del<SuccessResponse>(`/transactions/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: transactionKeys.all })
    },
  })
}
