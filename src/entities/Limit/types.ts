export interface ExpenseLimit {
  id: string
  account_id: string
  start_date: string
  end_date: string
  total_expenses_limit: number
  warning_threshold: number | null
  name: string | null
  created_at: string
}

export interface ExpenseLimitCategory {
  id: string
  expense_limit_id: string
  category_id: string | null
  amount_limit: number
  created_at: string
}

export interface ExpenseLimitWithCategories extends ExpenseLimit {
  categories: ExpenseLimitCategory[]
}

export interface Pagination {
  page: number
  limit: number
  total?: number
  totalPages?: number
}

export interface ExpenseLimitsResponse {
  data: ExpenseLimit[]
  pagination: Pagination
}

export interface LimitsFilters {
  accountId?: string
  date?: string
  page?: number
  limit?: number
}

export interface CreateExpenseLimitRequest {
  account_id?: string
  start_date: string
  end_date: string
  total_expenses_limit: number
  warning_threshold?: number | null
  name?: string | null
  categories?: Array<{
    category_id: string | null
    amount_limit: number
  }>
}

export interface UpdateExpenseLimitRequest {
  start_date?: string
  end_date?: string
  total_expenses_limit?: number
  warning_threshold?: number | null
  name?: string | null
  categories?: Array<{
    category_id: string | null
    amount_limit: number
  }>
}
