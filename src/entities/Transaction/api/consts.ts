export const transactionKeys = {
  all: ['transactions'] as const,
  list: (filters?: Record<string, string | number | undefined>) => 
    [...transactionKeys.all, 'list', filters] as const,
  categories: () => ['categories'] as const,
  accounts: () => ['accounts'] as const,
}
