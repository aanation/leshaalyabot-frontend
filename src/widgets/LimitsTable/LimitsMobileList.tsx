import { useState } from 'react'
import {
  Box,
  Card,
  CardContent,
  Typography,
  IconButton,
  CircularProgress,
  Stack,
} from '@mui/material'
import VisibilityIcon from '@mui/icons-material/Visibility'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import { useNavigate } from 'react-router-dom'
import type { ExpenseLimit } from '@/entities/Limit'
import { useDeleteLimit } from '@/entities/Limit/api'
import { DeleteLimitDialog } from './DeleteLimitDialog'
import dayjs from 'dayjs'

interface LimitsMobileListProps {
  limits: ExpenseLimit[]
  isLoading: boolean
}

export const LimitsMobileList = ({ limits, isLoading }: LimitsMobileListProps) => {
  const navigate = useNavigate()
  const { mutate: deleteLimit, isPending: isDeleting } = useDeleteLimit()
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [limitToDelete, setLimitToDelete] = useState<ExpenseLimit | null>(null)

  const handleEdit = (id: string) => {
    navigate(`/limits/${id}/edit`)
  }

  const handleView = (id: string) => {
    navigate(`/limits/${id}/status`)
  }

  const handleDeleteClick = (limit: ExpenseLimit) => {
    setLimitToDelete(limit)
    setDeleteDialogOpen(true)
  }

  const handleDeleteConfirm = () => {
    if (limitToDelete) {
      deleteLimit(limitToDelete.id, {
        onSuccess: () => {
          setDeleteDialogOpen(false)
          setLimitToDelete(null)
        },
        onError: (error) => {
          console.error('Failed to delete limit:', error)
        },
      })
    }
  }

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false)
    setLimitToDelete(null)
  }
  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
        <CircularProgress />
      </Box>
    )
  }

  if (limits.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Typography variant="body1" color="text.secondary">
          Нет лимитов
        </Typography>
      </Box>
    )
  }

  return (
    <Stack spacing={2}>
      {limits.map((limit) => (
        <Card key={limit.id}>
          <CardContent>
            {/* Название и действия */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
              <Typography variant="h6" component="div" sx={{ flex: 1 }}>
                {limit.name || 'Без названия'}
              </Typography>
              <Box sx={{ display: 'flex', gap: 0.5 }}>
                <IconButton size="small" color="primary" onClick={() => handleView(limit.id)}>
                  <VisibilityIcon fontSize="small" />
                </IconButton>
                <IconButton size="small" color="primary" onClick={() => handleEdit(limit.id)}>
                  <EditIcon fontSize="small" />
                </IconButton>
                <IconButton size="small" color="error" onClick={() => handleDeleteClick(limit)}>
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </Box>
            </Box>

            {/* Период */}
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Период: {dayjs(limit.start_date).format('DD.MM.YYYY')} - {dayjs(limit.end_date).format('DD.MM.YYYY')}
            </Typography>

            {/* Лимит */}
            <Typography variant="body1" sx={{ mt: 1 }}>
              Лимит: <strong>{limit.total_expenses_limit.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')}</strong>
            </Typography>
          </CardContent>
        </Card>
      ))}
      <DeleteLimitDialog
        open={deleteDialogOpen}
        limitName={limitToDelete?.name || null}
        onClose={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
        isDeleting={isDeleting}
      />
    </Stack>
  )
}
