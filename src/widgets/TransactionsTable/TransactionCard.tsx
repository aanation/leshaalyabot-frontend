import { useState } from 'react'
import { Box, Typography, ListItem, Divider, IconButton } from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import type { Transaction, Category } from '@/entities/Transaction'
import { formatAmount, formatDate } from '@/shared/helpers'
import { EditTransactionModal } from './EditTransactionModal'
import { DeleteTransactionModal } from './DeleteTransactionModal'

interface TransactionCardProps {
  transaction: Transaction
  showDivider?: boolean
  categories: Category[]
}

export const TransactionCard = ({
  transaction,
  showDivider = false,
  categories,
}: TransactionCardProps) => {
  const [editTransaction, setEditTransaction] = useState<Transaction | null>(null)
  const [deleteTransactionId, setDeleteTransactionId] = useState<string | null>(null)
  return (
    <Box>
      <ListItem
        sx={{
          py: 2,
          px: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'stretch',
          gap: 1,
        }}
      >
        {/* Категория + Сумма */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
            {transaction.type === 'expense'
              ? transaction.category?.name || 'Прочее'
              : transaction.type === 'topup'
                ? 'Пополнение'
                : 'Коррекция'}
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 'bold',
              color:
                transaction.amount < 0 ? 'error.main' : 'success.main',
            }}
          >
            {formatAmount(
              transaction.amount,
              transaction.type,
              transaction.account.currency
            )}
          </Typography>
        </Box>

        {/* Дата + Пользователь + Действия */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 1,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="caption" color="text.secondary">
              {formatDate(transaction.timestamp)}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              •
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {transaction.username}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 0.5 }}>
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
        </Box>

        {/* Комментарий */}
        {transaction.comment && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
            }}
          >
            {transaction.comment}
          </Typography>
        )}
      </ListItem>
      {showDivider && <Divider variant="fullWidth" sx={{ mx: 0 }} />}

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
    </Box>
  )
}
