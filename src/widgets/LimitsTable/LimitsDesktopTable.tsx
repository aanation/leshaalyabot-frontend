import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  CircularProgress,
  Box,
  Typography,
} from '@mui/material'
import VisibilityIcon from '@mui/icons-material/Visibility'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import { useNavigate } from 'react-router-dom'
import type { ExpenseLimit } from '@/entities/Limit'
import dayjs from 'dayjs'

interface LimitsDesktopTableProps {
  limits: ExpenseLimit[]
  isLoading: boolean
}

export const LimitsDesktopTable = ({ limits, isLoading }: LimitsDesktopTableProps) => {
  const navigate = useNavigate()

  const handleEdit = (id: string) => {
    navigate(`/limits/${id}/edit`)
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
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Название</TableCell>
            <TableCell>Период действия</TableCell>
            <TableCell align="right">Лимит</TableCell>
            <TableCell align="center">Действия</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {limits.map((limit) => (
            <TableRow key={limit.id} hover>
              <TableCell>
                {limit.name || 'Без названия'}
              </TableCell>
              <TableCell>
                {dayjs(limit.start_date).format('DD.MM.YYYY')} - {dayjs(limit.end_date).format('DD.MM.YYYY')}
              </TableCell>
              <TableCell align="right">
                {limit.total_expenses_limit.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')}
              </TableCell>
              <TableCell align="center">
                <IconButton size="small" color="primary">
                  <VisibilityIcon fontSize="small" />
                </IconButton>
                <IconButton size="small" color="primary" onClick={() => handleEdit(limit.id)}>
                  <EditIcon fontSize="small" />
                </IconButton>
                <IconButton size="small" color="error">
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
