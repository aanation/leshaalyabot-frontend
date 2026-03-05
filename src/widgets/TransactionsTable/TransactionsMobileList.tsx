import { Box, List, CircularProgress, Typography } from '@mui/material'
import type { Transaction, Category } from '@/entities/Transaction'
import { TransactionCard } from './TransactionCard'

interface TransactionsMobileListProps {
  transactions: Transaction[]
  isLoading: boolean
  categories: Category[]
}

export const TransactionsMobileList = ({
  transactions,
  isLoading,
  categories,
}: TransactionsMobileListProps) => {
  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
        <CircularProgress />
      </Box>
    )
  }

  if (transactions.length === 0) {
    return (
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Typography color="text.secondary">Транзакций не найдено</Typography>
      </Box>
    )
  }

  return (
    <List disablePadding>
      {transactions.map((transaction, index) => (
        <TransactionCard
          key={transaction.id}
          transaction={transaction}
          showDivider={index < transactions.length - 1}
          categories={categories}
        />
      ))}
    </List>
  )
}
