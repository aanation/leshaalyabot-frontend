import { useState } from 'react'
import { Box, Typography, ListItem, Divider, IconButton } from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import type { Transaction } from '@/entities/Transaction'
import { formatAmount, formatDate } from '@/shared/helpers'
import { EditTransactionModal } from './EditTransactionModal'
import { DeleteTransactionModal } from './DeleteTransactionModal'

interface TransactionCardProps {
  transaction: Transaction
  showDivider?: boolean
  categories: string[]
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
        {/* Категория + Сумма + Действия */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
            {transaction.category}
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 'bold',
                color:
                  transaction.type === 'expense' ? 'error.main' : 'success.main',
              }}
            >
              {formatAmount(
                transaction.amount,
                transaction.type,
                transaction.account.currency
              )}
            </Typography>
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
        </Box>

        {/* Дата + Пользователь */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
          }}
        >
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
