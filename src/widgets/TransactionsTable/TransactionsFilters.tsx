import { useMediaQuery, useTheme } from '@mui/material'
import type { Dayjs } from 'dayjs'
import type { AccountWithDefault, Category } from '@/entities/Transaction'
import { TransactionsFiltersDesktop } from './TransactionsFiltersDesktop'
import { TransactionsFiltersMobile } from './TransactionsFiltersMobile'

interface TransactionsFiltersProps {
  selectedCategory: string
  onCategoryChange: (category: string) => void
  selectedAccountId: string
  onAccountChange: (accountId: string) => void
  selectedType: string
  onTypeChange: (type: string) => void
  startDate: Dayjs | null
  onStartDateChange: (date: Dayjs | null) => void
  endDate: Dayjs | null
  onEndDateChange: (date: Dayjs | null) => void
  categories: Category[]
  accounts: AccountWithDefault[]
}

export const TransactionsFilters = (props: TransactionsFiltersProps) => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  return isMobile ? (
    <TransactionsFiltersMobile {...props} />
  ) : (
    <TransactionsFiltersDesktop {...props} />
  )
}
