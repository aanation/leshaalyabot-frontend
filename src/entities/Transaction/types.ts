export type TransactionType = 'expense' | 'topup' | 'correction'

export type Currency = 'RUB' | 'RSD' | 'EUR' | 'USD'

export interface Account {
  id: string
  name: string
  currency: Currency
}

export interface Category {
  id: string
  name: string
}

export interface Transaction {
  id: string
  username: string
  type: TransactionType
  category: Category | null
  amount: number
  account_id: string
  account: Account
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
  totalExpenses: number
  totalTopups: number
  totalCorrections: number
  account: Account
}

export interface TransactionsFilters extends Record<string, unknown> {
  startDate?: string
  endDate?: string
  accountId?: string
  categoryId?: string | null
  type?: TransactionType
  page?: number
  limit?: number
}

export interface CategoriesResponse {
  categories: Category[]
}

export interface AccountWithDefault {
  id: string
  name: string
  currency: Currency
  isDefault: boolean
}

export interface AccountsResponse {
  accounts: AccountWithDefault[]
}

export interface UpdateTransactionRequest {
  categoryId?: string | null
  amount?: number
  comment?: string
}

export interface SuccessResponse {
  success: boolean
}
