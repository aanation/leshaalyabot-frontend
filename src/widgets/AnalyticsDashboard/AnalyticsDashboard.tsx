import { useState } from 'react'
import {
  Box,
  Container,
  Card,
  CardContent,
  Typography,
  useTheme,
  useMediaQuery,
  Divider,
} from '@mui/material'
import { PieChart } from '@mui/x-charts/PieChart'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import type { Dayjs } from 'dayjs'
import 'dayjs/locale/ru'
import { useGetExpensesAnalytics } from '@/entities/Analytics'
import { useGetAccounts } from '@/entities/Transaction'
import { AnalyticsFiltersDesktop } from './AnalyticsFiltersDesktop'
import { AnalyticsFiltersMobile } from './AnalyticsFiltersMobile'
import type { Currency } from '@/entities/Transaction/types'

const getCurrencySymbol = (currency: Currency): string => {
  const symbols = {
    RUB: '₽',
    EUR: '€',
    USD: '$',
    RSD: 'RSD'
  }
  return symbols[currency]
}

const formatNumber = (num: number): string => {
  return Math.abs(num).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}

export const AnalyticsDashboard = () => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  const [selectedAccountId, setSelectedAccountId] = useState<string>('default')
  const [startDate, setStartDate] = useState<Dayjs | null>(null)
  const [endDate, setEndDate] = useState<Dayjs | null>(null)

  const { data: accountsData } = useGetAccounts()
  const { data, isLoading, error } = useGetExpensesAnalytics({
    startDate: startDate ? startDate.toISOString() : undefined,
    endDate: endDate ? endDate.hour(23).minute(59).second(59).millisecond(999).toISOString() : undefined,
    accountId: selectedAccountId !== 'default' ? selectedAccountId : undefined,
  })

  const handleAccountChange = (accountId: string) => {
    setSelectedAccountId(accountId)
  }

  if (error) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Typography color="error">Ошибка загрузки аналитики</Typography>
      </Container>
    )
  }

  // Получаем валюту из выбранного счета или дефолтного
  const selectedAccount = selectedAccountId !== 'default'
    ? accountsData?.accounts.find(a => a.id === selectedAccountId)
    : accountsData?.accounts.find(a => a.isDefault)
  
  const currency = selectedAccount?.currency || 'RUB'
  const currencySymbol = getCurrencySymbol(currency)

  // Формируем данные для PieChart
  const pieData = data?.expensesAnalytics.map((item, index) => {
    const categoryName = item.category?.name || 'Прочее'
    return {
      id: index,
      value: Math.abs(item.total),
      label: `${categoryName} ${formatNumber(item.total)} ${currencySymbol} (${item.percent.toFixed(1)}%)`,
    }
  }) || []

  // Формируем подзаголовок для диаграммы
  const getChartSubtitle = (): string => {
    const parts: string[] = []
    
    if (startDate || endDate) {
      const dateRange = [
        startDate ? startDate.format('DD.MM.YYYY') : '',
        endDate ? endDate.format('DD.MM.YYYY') : ''
      ].filter(Boolean).join(' - ')
      parts.push(dateRange)
    } else {
      parts.push('За все время')
    }
    
    if (selectedAccountId !== 'default' && selectedAccount) {
      parts.push(selectedAccount.name)
    } else {
      parts.push('Счет: по умолчанию')
    }
    
    return parts.join(' • ')
  }

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="ru">
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom sx={{ mb: 3 }}>
          Аналитика
        </Typography>

        {/* Фильтры */}
        {isMobile ? (
          <AnalyticsFiltersMobile
            selectedAccountId={selectedAccountId}
            onAccountChange={handleAccountChange}
            startDate={startDate}
            onStartDateChange={setStartDate}
            endDate={endDate}
            onEndDateChange={setEndDate}
            accounts={accountsData?.accounts || []}
          />
        ) : (
          <AnalyticsFiltersDesktop
            selectedAccountId={selectedAccountId}
            onAccountChange={handleAccountChange}
            startDate={startDate}
            onStartDateChange={setStartDate}
            endDate={endDate}
            onEndDateChange={setEndDate}
            accounts={accountsData?.accounts || []}
          />
        )}

        <Divider sx={{ mb: 3 }} />

        {isLoading ? (
          <Typography>Загрузка...</Typography>
        ) : (
          <>
            {/* Карточки с общими суммами */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 3 }}>
              <Card sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 8px)', md: '1 1 calc(33.333% - 11px)' } }}>
                <CardContent>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Сумма расходов
                  </Typography>
                  <Typography variant="h5">
                    {formatNumber(data?.totalExpenses || 0)} {currencySymbol}
                  </Typography>
                </CardContent>
              </Card>

              <Card sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 8px)', md: '1 1 calc(33.333% - 11px)' } }}>
                <CardContent>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Сумма пополнений
                  </Typography>
                  <Typography variant="h5">
                    {formatNumber(data?.totalTopups || 0)} {currencySymbol}
                  </Typography>
                </CardContent>
              </Card>

              <Card sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 8px)', md: '1 1 calc(33.333% - 11px)' } }}>
                <CardContent>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Сумма коррекций
                  </Typography>
                  <Typography variant="h5">
                    {(data?.totalCorrections || 0).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} {currencySymbol}
                  </Typography>
                </CardContent>
              </Card>
            </Box>

            {/* Диаграмма */}
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Категории
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  {getChartSubtitle()}
                </Typography>
                
                {pieData.length > 0 ? (
                  <Box sx={{ width: '100%', height: isMobile ? 400 : 500, mt: 2 }}>
                    <PieChart
                      series={[
                        {
                          data: pieData,
                        },
                      ]}
                      height={isMobile ? 400 : 500}
                    />
                  </Box>
                ) : (
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                    Нет данных для отображения
                  </Typography>
                )}
              </CardContent>
            </Card>
          </>
        )}
      </Container>
    </LocalizationProvider>
  )
}
