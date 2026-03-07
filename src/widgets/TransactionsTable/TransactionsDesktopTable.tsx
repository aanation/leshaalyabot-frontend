import { useState } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  CircularProgress,
  Typography,
  Chip,
  IconButton,
  Box,
} from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import type { Transaction, TransactionType, Category } from '@/entities/Transaction'
import { formatAmount, formatDate } from '@/shared/helpers'
import { EditTransactionModal } from './EditTransactionModal'
import { DeleteTransactionModal } from './DeleteTransactionModal'

const typeColors: Record<TransactionType, 'error' | 'success' | 'info'> = {
  expense: 'error',
  topup: 'success',
  correction: 'info',
}

const typeLabels: Record<TransactionType, string> = {
  expense: 'Расход',
  topup: 'Пополнение',
  correction: 'Корректировка',
}

interface TransactionsDesktopTableProps {
  transactions: Transaction[]
  isLoading: boolean
  categories: Category[]
}

export const TransactionsDesktopTable = ({
  transactions,
  isLoading,
  categories,
}: TransactionsDesktopTableProps) => {
  const [editTransaction, setEditTransaction] = useState<Transaction | null>(null)
  const [deleteTransactionId, setDeleteTransactionId] = useState<string | null>(null)

  return (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Дата</TableCell>
            <TableCell>Тип</TableCell>
            <TableCell>Категория</TableCell>
            <TableCell>Сумма</TableCell>
            <TableCell>Комментарий</TableCell>
            <TableCell>Пользователь</TableCell>
            <TableCell align="right">Действия</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {isLoading ? (
            <TableRow>
              <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                <CircularProgress />
              </TableCell>
            </TableRow>
          ) : transactions.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                <Typography color="text.secondary">
                  Транзакций не найдено
                </Typography>
              </TableCell>
            </TableRow>
          ) : (
            transactions.map((transaction: Transaction) => (
              <TableRow key={transaction.id} hover>
                <TableCell>{formatDate(transaction.timestamp)}</TableCell>
                <TableCell>
                  <Chip
                    label={typeLabels[transaction.type]}
                    color={typeColors[transaction.type]}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  {transaction.type === 'expense'
                    ? transaction.category?.name || 'Прочее'
                    : transaction.type === 'topup'
                      ? 'Пополнение'
                      : 'Коррекция'}
                </TableCell>
                <TableCell
                  sx={{
                    fontWeight: 'bold',
                    color:
                      transaction.amount < 0
                        ? 'error.main'
                        : 'success.main',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {formatAmount(
                    transaction.amount,
                    transaction.type,
                    transaction.account.currency
                  )}
                </TableCell>
                <TableCell>{transaction.comment}</TableCell>
                <TableCell>{transaction.username}</TableCell>
                <TableCell align="right">
                  <Box sx={{ display: 'flex', gap: 0.5, justifyContent: 'flex-end' }}>
                    <IconButton
                      size="small"
                      onClick={() => setEditTransaction(transaction)}
                      color="primary"
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => setDeleteTransactionId(transaction.id)}
                      color="error"
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      <EditTransactionModal
        transaction={editTransaction}
        categories={categories}
        open={editTransaction !== null}
        onClose={() => setEditTransaction(null)}
      />

      <DeleteTransactionModal
        transactionId={deleteTransactionId}
        open={deleteTransactionId !== null}
        onClose={() => setDeleteTransactionId(null)}
      />
    </TableContainer>
  )
}
