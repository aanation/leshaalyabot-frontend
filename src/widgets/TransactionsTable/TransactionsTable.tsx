import { useState } from 'react'
import {
  Box,
  TablePagination,
  Typography,
  useTheme,
  useMediaQuery,
  Divider,
} from '@mui/material'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import type { Dayjs } from 'dayjs'
import 'dayjs/locale/ru'
import { useGetTransactions, useGetCategories, useGetAccounts } from '@/entities/Transaction'
import { TransactionsFilters } from './TransactionsFilters'
import { TransactionsMobileList } from './TransactionsMobileList'
import { TransactionsDesktopTable } from './TransactionsDesktopTable'

export const TransactionsTable = () => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(20)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedAccountId, setSelectedAccountId] = useState<string>('default')
  const [selectedType, setSelectedType] = useState<string>('all')
  const [startDate, setStartDate] = useState<Dayjs | null>(null)
  const [endDate, setEndDate] = useState<Dayjs | null>(null)

  const { data: categoriesData } = useGetCategories()
  const { data: accountsData } = useGetAccounts()

  const { data, isLoading, error } = useGetTransactions({
    page: page + 1,
    limit: rowsPerPage,
    startDate: startDate ? startDate.toISOString() : undefined,
    endDate: endDate ? endDate.hour(23).minute(59).second(59).millisecond(999).toISOString() : undefined,
    accountId: selectedAccountId !== 'default' ? selectedAccountId : undefined,
    categoryId: selectedCategory === 'all' 
      ? undefined 
      : selectedCategory === 'null' 
      ? null 
      : selectedCategory,
    type: selectedType !== 'all' ? (selectedType as 'expense' | 'topup' | 'correction') : undefined,
  })

  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage)
  }

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10))
    setPage(0)
  }

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category)
    setPage(0)
  }

  const handleAccountChange = (accountId: string) => {
    setSelectedAccountId(accountId)
    setPage(0)
  }

  const handleTypeChange = (type: string) => {
    setSelectedType(type)
    setPage(0)
  }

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
        <TransactionsFilters
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
          selectedAccountId={selectedAccountId}
          onAccountChange={handleAccountChange}
          selectedType={selectedType}
          onTypeChange={handleTypeChange}
          startDate={startDate}
          onStartDateChange={setStartDate}
          endDate={endDate}
          onEndDateChange={setEndDate}
          categories={categoriesData?.categories || []}
          accounts={accountsData?.accounts || []}
        />
        <Divider sx={{ mb: 3 }} />

        {/* Сумма расходов, пополнений и коррекций */}
        {data && (
          <Box sx={{ mb: 2, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
            <Typography variant="body2" color="text.secondary">
              Сумма расходов: {Math.abs(data.totalExpenses || 0).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} {data.account.currency === 'RUB' ? '₽' : data.account.currency === 'EUR' ? '€' : data.account.currency === 'USD' ? '$' : 'RSD'}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Сумма пополнений: {Math.abs(data.totalTopups || 0).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} {data.account.currency === 'RUB' ? '₽' : data.account.currency === 'EUR' ? '€' : data.account.currency === 'USD' ? '$' : 'RSD'}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Сумма коррекций: {(data.totalCorrections || 0).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} {data.account.currency === 'RUB' ? '₽' : data.account.currency === 'EUR' ? '€' : data.account.currency === 'USD' ? '$' : 'RSD'}
            </Typography>
          </Box>
        )}

        {/* Desktop: Таблица, Mobile: Список */}
        {isMobile ? (
          <TransactionsMobileList
            transactions={data?.data || []}
            isLoading={isLoading}
            categories={categoriesData?.categories || []}
          />
        ) : (
          <TransactionsDesktopTable
            transactions={data?.data || []}
            isLoading={isLoading}
            categories={categoriesData?.categories || []}
          />
        )}

        {/* Пагинация */}
        {data && (
          <Box sx={{ mt: isMobile ? 2 : 0 }}>
            <TablePagination
              component="div"
              count={data.pagination.total}
              page={page}
              onPageChange={handleChangePage}
              rowsPerPage={rowsPerPage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              rowsPerPageOptions={isMobile ? [10, 20, 50] : [10, 20, 50, 100]}
              labelRowsPerPage={
                isMobile ? 'На странице:' : 'Строк на странице:'
              }
              labelDisplayedRows={({ from, to, count }) =>
                `${from}-${to} из ${count}`
              }
            />
          </Box>
        )}
      </Box>
    </LocalizationProvider>
  )
}

