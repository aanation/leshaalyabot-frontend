import { Card, CardContent, Box, Typography } from '@mui/material'
import dayjs from 'dayjs'
import type { Transaction, TransactionType } from '@/entities/Transaction'

const typeIcons: Record<TransactionType, string> = {
  expense: '🔴',
  topup: '🟢',
  correction: '🔵',
}

interface TransactionCardProps {
  transaction: Transaction
}

export const TransactionCard = ({ transaction }: TransactionCardProps) => {
  const formatAmount = (amount: number, type: TransactionType) => {
    const formatted = Math.abs(amount).toFixed(2)
    return type === 'expense' ? `-${formatted} ₽` : `+${formatted} ₽`
  }

  const formatDate = (dateString: string) => {
    return dayjs(dateString).format('DD MMM HH:mm')
  }

  return (
    <Card
      sx={{
        '&:hover': {
          boxShadow: 3,
        },
        transition: 'box-shadow 0.2s',
      }}
    >
      <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
        {/* Заголовок: иконка + категория + сумма */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            mb: 1,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flex: 1 }}>
            <Typography component="span" sx={{ fontSize: '1.2rem' }}>
              {typeIcons[transaction.type]}
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 600,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {transaction.category}
            </Typography>
          </Box>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 'bold',
              color:
                transaction.type === 'expense' ? 'error.main' : 'success.main',
              ml: 1,
              flexShrink: 0,
            }}
          >
            {formatAmount(transaction.amount, transaction.type)}
          </Typography>
        </Box>

        {/* Метаданные: дата + пользователь */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            mb: 1,
          }}
        >
          <Typography variant="caption" color="text.secondary">
            {formatDate(transaction.timestamp)}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            •
          </Typography>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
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
      </CardContent>
    </Card>
  )
}
