import { Box, Card, CardContent, LinearProgress, Typography } from '@mui/material'
import type { ExpenseLimitStatus } from '@/entities/Limit/types'
import type { Account } from '@/entities/Transaction/types'
import dayjs from 'dayjs'

const formatNumber = (num: number): string => {
  return Math.abs(num).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}

const getProgressColor = (percentage: number, isExceeded: boolean, isWarning: boolean): 'error' | 'warning' | 'success' => {
  if (isExceeded) return 'error'
  if (isWarning || percentage >= 70) return 'warning'
  return 'success'
}

interface LimitStatusViewProps {
  status: ExpenseLimitStatus
  account: Account
}

export const LimitStatusView = ({ status, account }: LimitStatusViewProps) => {
  const { limit, total_spent, total_percentage, is_exceeded, is_warning, category_statuses } = status

  return (
    <>
      <Typography variant="subtitle1" color="text.secondary" gutterBottom sx={{ mb: 3 }}>
        {limit.name || 'Без названия'} • {dayjs(limit.start_date).format('DD.MM.YYYY')} - {dayjs(limit.end_date).format('DD.MM.YYYY')}
      </Typography>

      {/* Общие расходы */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Общие расходы
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', mb: 1 }}>
            <Typography variant="h6">
              {formatNumber(total_spent)} {account.currency} / {formatNumber(limit.total_expenses_limit)} {account.currency}
            </Typography>
            <Typography variant="h6" color={getProgressColor(total_percentage, is_exceeded, is_warning)}>
              {Math.min(total_percentage, 100).toFixed(0)}%
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={Math.min(total_percentage, 100)}
            color={getProgressColor(total_percentage, is_exceeded, is_warning)}
            sx={{ height: 8, borderRadius: 1 }}
          />
          {is_exceeded && (
            <Typography variant="caption" color="error" sx={{ mt: 1, display: 'block' }}>
              Превышен лимит расходов!
            </Typography>
          )}
        </CardContent>
      </Card>

      {/* Расходы по категориям */}
      {category_statuses.length > 0 && (
        <Box>
          <Typography variant="h6" gutterBottom>
            Расходы по категориям
          </Typography>
          {category_statuses.map((categoryStatus, index) => {
            const percentage = categoryStatus.percentage
            const isExceeded = categoryStatus.is_exceeded
            const isWarning = percentage >= 70

            return (
              <Card key={index} sx={{ mb: 2 }}>
                <CardContent>
                  <Typography variant="subtitle1" gutterBottom>
                    {categoryStatus.category_name}
                  </Typography>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', mb: 1 }}>
                    <Typography variant="body2" color="text.secondary">
                      {formatNumber(categoryStatus.spent)} {account.currency} / {formatNumber(categoryStatus.amount_limit)} {account.currency}
                    </Typography>
                    <Typography
                      variant="body1"
                      color={getProgressColor(percentage, isExceeded, isWarning)}
                      sx={{ fontWeight: 'medium' }}
                    >
                      {Math.min(percentage, 100).toFixed(0)}%
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={Math.min(percentage, 100)}
                    color={getProgressColor(percentage, isExceeded, isWarning)}
                    sx={{ height: 6, borderRadius: 1 }}
                  />
                  {isExceeded && (
                    <Typography variant="caption" color="error" sx={{ mt: 1, display: 'block' }}>
                      Превышен лимит расходов!
                    </Typography>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </Box>
      )}
    </>
  )
}
