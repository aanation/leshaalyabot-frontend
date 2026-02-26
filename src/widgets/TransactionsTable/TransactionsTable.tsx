import { useState } from 'react'
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  CircularProgress,
  Typography,
  Chip,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  type SelectChangeEvent,
  Stack,
} from '@mui/material'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import dayjs, { Dayjs } from 'dayjs'
import 'dayjs/locale/ru'
import { useGetTransactions, useGetCategories } from '@/entities/Transaction'
import type { Transaction, TransactionType } from '@/entities/Transaction'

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

export const TransactionsTable = () => {
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(20)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [startDate, setStartDate] = useState<Dayjs | null>(null)
  const [endDate, setEndDate] = useState<Dayjs | null>(null)

  const { data: categoriesData } = useGetCategories()
  
  const { data, isLoading, error } = useGetTransactions({
    page: page + 1,
    limit: rowsPerPage,
    startDate: startDate ? startDate.toISOString() : undefined,
    endDate: endDate ? endDate.toISOString() : undefined,
  })

  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage)
  }

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10))
    setPage(0)
  }

  const handleCategoryChange = (event: SelectChangeEvent) => {
    setSelectedCategory(event.target.value)
    setPage(0)
  }

  const formatAmount = (amount: number, type: TransactionType) => {
    const formatted = Math.abs(amount).toFixed(2)
    return type === 'expense' ? `-${formatted} ₽` : `+${formatted} ₽`
  }

  const formatDate = (dateString: string) => {
    return dayjs(dateString).format('DD.MM.YYYY HH:mm')
  }

  // Фильтрация по категории на клиенте (если нужно)
  const filteredTransactions = data?.data.filter(
    (transaction) =>
      selectedCategory === 'all' || transaction.category === selectedCategory
  ) || []

  if (error) {
    return (
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Typography color="error">Ошибка загрузки транзакций</Typography>
      </Box>
    )
  }

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="ru">
      <Box sx={{ width: '100%' }}>
        {/* Фильтры */}
        <Paper sx={{ p: 2, mb: 2 }}>
          <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
            <FormControl sx={{ minWidth: 200 }}>
              <InputLabel>Категория</InputLabel>
              <Select
                value={selectedCategory}
                label="Категория"
                onChange={handleCategoryChange}
              >
                <MenuItem value="all">Все категории</MenuItem>
                {categoriesData?.categories.map((category) => (
                  <MenuItem key={category} value={category}>
                    {category}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <DatePicker
              label="Дата от"
              value={startDate}
              onChange={(newValue) => setStartDate(newValue)}
              slotProps={{
                textField: { size: 'medium' },
              }}
            />

            <DatePicker
              label="Дата до"
              value={endDate}
              onChange={(newValue) => setEndDate(newValue)}
              slotProps={{
                textField: { size: 'medium' },
              }}
            />
          </Stack>
        </Paper>

        {/* Таблица */}
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Дата</TableCell>
                <TableCell>Тип</TableCell>
                <TableCell>Категория</TableCell>
                <TableCell>Сумма</TableCell>
                <TableCell>Комментарий</TableCell>
                <TableCell>Пользователь</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                    <CircularProgress />
                  </TableCell>
                </TableRow>
              ) : filteredTransactions.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                    <Typography color="text.secondary">
                      Транзакций не найдено
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                filteredTransactions.map((transaction: Transaction) => (
                  <TableRow key={transaction.id} hover>
                    <TableCell>{formatDate(transaction.timestamp)}</TableCell>
                    <TableCell>
                      <Chip
                        label={typeLabels[transaction.type]}
                        color={typeColors[transaction.type]}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>{transaction.category}</TableCell>
                    <TableCell
                      sx={{
                        fontWeight: 'bold',
                        color:
                          transaction.type === 'expense'
                            ? 'error.main'
                            : 'success.main',
                      }}
                    >
                      {formatAmount(transaction.amount, transaction.type)}
                    </TableCell>
                    <TableCell>{transaction.comment}</TableCell>
                    <TableCell>{transaction.username}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>

          {/* Пагинация */}
          {data && (
            <TablePagination
              component="div"
              count={data.pagination.total}
              page={page}
              onPageChange={handleChangePage}
              rowsPerPage={rowsPerPage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              rowsPerPageOptions={[10, 20, 50, 100]}
              labelRowsPerPage="Строк на странице:"
              labelDisplayedRows={({ from, to, count }) =>
                `${from}-${to} из ${count}`
              }
            />
          )}
        </TableContainer>
      </Box>
    </LocalizationProvider>
  )
}
