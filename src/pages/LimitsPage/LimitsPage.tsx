import { useState } from 'react'
import {
  Container,
  Typography,
  Box,
  CircularProgress,
  TablePagination,
  useTheme,
  useMediaQuery,
  Divider,
  Stack,
} from '@mui/material'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import type { Dayjs } from 'dayjs'
import dayjs from 'dayjs'
import 'dayjs/locale/ru'
import { useGetLimitsStatuses } from '@/entities/Limit/api'
import { useGetAccounts } from '@/entities/Transaction'
import { LimitStatusView } from '@/widgets/LimitStatusView'
import { LimitsFiltersDesktop } from '@/widgets/LimitsTable/LimitsFiltersDesktop'
import { LimitsFiltersMobile } from '@/widgets/LimitsTable/LimitsFiltersMobile'

const LimitsPage = () => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(20)
  const [selectedAccountId, setSelectedAccountId] = useState<string>('default')
  const [selectedDate, setSelectedDate] = useState<Dayjs | null>(dayjs())

  const { data: accountsData } = useGetAccounts()

  // Получаем ID дефолтного счета
  const defaultAccount = accountsData?.accounts.find(a => a.isDefault)
  const accountId = selectedAccountId === 'default' ? (defaultAccount?.id || '') : selectedAccountId

  const { data, isLoading } = useGetLimitsStatuses({
    accountId,
    date: selectedDate ? selectedDate.toISOString() : undefined,
    page: page + 1,
    limit: rowsPerPage,
  })

  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage)
  }

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10))
    setPage(0)
  }

  const handleAccountChange = (value: string) => {
    setSelectedAccountId(value)
    setPage(0)
  }

  const handleDateChange = (date: Dayjs | null) => {
    setSelectedDate(date)
    setPage(0)
  }

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="ru">
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom sx={{ mb: 3 }}>
          Лимиты
        </Typography>

        {/* Фильтры */}
        {isMobile ? (
          <LimitsFiltersMobile
            selectedAccountId={selectedAccountId}
            onAccountChange={handleAccountChange}
            selectedDate={selectedDate}
            onDateChange={handleDateChange}
            accounts={accountsData?.accounts || []}
          />
        ) : (
          <LimitsFiltersDesktop
            selectedAccountId={selectedAccountId}
            onAccountChange={handleAccountChange}
            selectedDate={selectedDate}
            onDateChange={handleDateChange}
            accounts={accountsData?.accounts || []}
          />
        )}

        <Divider sx={{ mb: 4 }} />

        {/* Лоадер */}
        {isLoading && (
          <Box display="flex" justifyContent="center" py={8}>
            <CircularProgress />
          </Box>
        )}

        {/* Список статусов */}
        {!isLoading && data && (
          <>
            {data.data.length === 0 ? (
              <Typography variant="body1" color="text.secondary" align="center" py={8}>
                Нет лимитов для выбранных фильтров
              </Typography>
            ) : (
              <Stack spacing={4}>
                {data.data.map((status, index) => (
                  <Box key={index}>
                    <LimitStatusView status={status} account={data.account} />
                    {index < data.data.length - 1 && <Divider sx={{ mt: 4 }} />}
                  </Box>
                ))}
              </Stack>
            )}

            {/* Пагинация */}
            {data.data.length > 0 && (
              <Box sx={{ mt: 4 }}>
                <TablePagination
                  component="div"
                  count={data.pagination.total || 0}
                  page={page}
                  onPageChange={handleChangePage}
                  rowsPerPage={rowsPerPage}
                  onRowsPerPageChange={handleChangeRowsPerPage}
                  rowsPerPageOptions={isMobile ? [10, 20, 50] : [10, 20, 50, 100]}
                  labelRowsPerPage={isMobile ? 'На странице:' : 'Строк на странице:'}
                  labelDisplayedRows={({ from, to, count }) => `${from}-${to} из ${count}`}
                />
              </Box>
            )}
          </>
        )}
      </Container>
    </LocalizationProvider>
  )
}

export default LimitsPage
