export type TransactionType = 'expense' | 'topup' | 'correction'

export interface Transaction {
  id: string
  username: string
  type: TransactionType
  category: string
  amount: number
  account_id: string
  comment: string
  timestamp: string
  message_id: string | null
  chat_id: string | null
}

export interface Pagination {
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface TransactionsResponse {
  data: Transaction[]
  pagination: Pagination
}

export interface TransactionsFilters extends Record<string, unknown> {
  startDate?: string
  endDate?: string
  page?: number
  limit?: number
}

export interface CategoriesResponse {
  categories: string[]
}
