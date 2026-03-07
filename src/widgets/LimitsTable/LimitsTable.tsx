import { useState } from 'react'
import {
  Box,
  TablePagination,
  useTheme,
  useMediaQuery,
  Divider,
  Fab,
  Tooltip,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import { useNavigate } from 'react-router-dom'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import type { Dayjs } from 'dayjs'
import dayjs from 'dayjs'
import 'dayjs/locale/ru'
import { useGetLimits } from '@/entities/Limit'
import { useGetAccounts } from '@/entities/Transaction'
import { ROUTES_DICTIONARY } from '@/shared/constants'
import { LimitsFiltersDesktop } from './LimitsFiltersDesktop'
import { LimitsFiltersMobile } from './LimitsFiltersMobile'
import { LimitsDesktopTable } from './LimitsDesktopTable'
import { LimitsMobileList } from './LimitsMobileList'

export const LimitsTable = () => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const navigate = useNavigate()

  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(20)
  const [selectedAccountId, setSelectedAccountId] = useState<string>('default')
  const [selectedDate, setSelectedDate] = useState<Dayjs | null>(dayjs())

  const { data: accountsData } = useGetAccounts()

  // Получаем ID дефолтного счета
  const defaultAccount = accountsData?.accounts.find(a => a.isDefault)
  const accountId = selectedAccountId === 'default' ? (defaultAccount?.id || '') : selectedAccountId

  const { data, isLoading } = useGetLimits({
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

  const handleAccountChange = (accountId: string) => {
    setSelectedAccountId(accountId)
    setPage(0)
  }

  const handleDateChange = (date: Dayjs | null) => {
    setSelectedDate(date)
    setPage(0)
  }

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="ru">
      <Box sx={{ width: '100%' }}>
        {/* Floating кнопка создания */}
        <Tooltip title="Создать лимит" placement="left">
          <Fab
            color="primary"
            aria-label="Создать лимит"
            sx={{
              position: 'fixed',
              bottom: 24,
              right: 24,
              zIndex: 1000,
            }}
            onClick={() => navigate(ROUTES_DICTIONARY.createLimit)}
          >
            <AddIcon />
          </Fab>
        </Tooltip>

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

        <Divider sx={{ mb: 3 }} />

        {/* Desktop: Таблица, Mobile: Список */}
        {isMobile ? (
          <LimitsMobileList
            limits={data?.data || []}
            isLoading={isLoading}
          />
        ) : (
          <LimitsDesktopTable
            limits={data?.data || []}
            isLoading={isLoading}
          />
        )}

        {/* Пагинация */}
        {data && data.data.length > 0 && (
          <Box sx={{ mt: isMobile ? 2 : 0 }}>
            <TablePagination
              component="div"
              count={data.pagination.total || 0}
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
