import { useState, useEffect } from 'react'
import {
  Box,
  Chip,
  IconButton,
  Drawer,
  Stack,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  type SelectChangeEvent,
  Typography,
} from '@mui/material'
import FilterListIcon from '@mui/icons-material/FilterList'
import CloseIcon from '@mui/icons-material/Close'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import type { Dayjs } from 'dayjs'
import type { AccountWithDefault } from '@/entities/Transaction'
import { formatFilterDate } from '@/shared/helpers'

interface AnalyticsFiltersMobileProps {
  selectedAccountId: string
  onAccountChange: (accountId: string) => void
  startDate: Dayjs | null
  onStartDateChange: (date: Dayjs | null) => void
  endDate: Dayjs | null
  onEndDateChange: (date: Dayjs | null) => void
  accounts: AccountWithDefault[]
}

export const AnalyticsFiltersMobile = ({
  selectedAccountId,
  onAccountChange,
  startDate,
  onStartDateChange,
  endDate,
  onEndDateChange,
  accounts,
}: AnalyticsFiltersMobileProps) => {
  const [drawerOpen, setDrawerOpen] = useState(false)

  // Локальный стейт для drawer
  const [localAccountId, setLocalAccountId] = useState(selectedAccountId)
  const [localStartDate, setLocalStartDate] = useState(startDate)
  const [localEndDate, setLocalEndDate] = useState(endDate)

  // Синхронизируем локальный стейт при открытии drawer
  useEffect(() => {
    if (drawerOpen) {
      setLocalAccountId(selectedAccountId)
      setLocalStartDate(startDate)
      setLocalEndDate(endDate)
    }
  }, [drawerOpen, selectedAccountId, startDate, endDate])

  const handleLocalAccountChange = (event: SelectChangeEvent) => {
    setLocalAccountId(event.target.value)
  }

  const handleApply = () => {
    onAccountChange(localAccountId)
    onStartDateChange(localStartDate)
    onEndDateChange(localEndDate)
    setDrawerOpen(false)
  }

  const handleReset = () => {
    onAccountChange('default')
    onStartDateChange(null)
    onEndDateChange(null)
    setDrawerOpen(false)
  }

  const handleAccountDelete = () => {
    onAccountChange('default')
  }

  const handleStartDateDelete = () => {
    onStartDateChange(null)
  }

  const handleEndDateDelete = () => {
    onEndDateChange(null)
  }

  const accountLabel =
    selectedAccountId === 'default'
      ? 'По умолчанию'
      : accounts.find((a) => a.id === selectedAccountId)?.name || 'Счет'

  // Проверка, применены ли какие-либо фильтры
  const hasActiveFilters =
    selectedAccountId !== 'default' ||
    startDate !== null ||
    endDate !== null

  return (
    <Box sx={{ mb: 3 }}>
      {/* Строка с фильтрами и кнопкой */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        {/* Активные фильтры в виде чипов */}
        {hasActiveFilters && (
          <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1, flex: 1 }}>
            {/* Счет */}
            {selectedAccountId !== 'default' && (
              <Chip
                color='info'
                label={accountLabel}
                onDelete={handleAccountDelete}
                size="small"
              />
            )}

            {/* Начальная дата */}
            {startDate && (
              <Chip
                color='info'
                label={`От: ${formatFilterDate(startDate)}`}
                onDelete={handleStartDateDelete}
                size="small"
              />
            )}

            {/* Конечная дата */}
            {endDate && (
              <Chip
                color='info'
                label={`До: ${formatFilterDate(endDate)}`}
                onDelete={handleEndDateDelete}
                size="small"
              />
            )}
          </Stack>
        )}

        {/* Текст Фильтры */}
        <Box sx={{ display: 'flex', alignItems: 'center', ml: 1 }}>
          <Typography
            variant="caption"
            color={hasActiveFilters ? 'primary' : 'text.secondary'}
            sx={{ ml: hasActiveFilters ? 1 : 0, mr: 0 }}
          >
            Фильтры
          </Typography>

          {/* Кнопка открытия фильтров */}
          <IconButton
            onClick={() => setDrawerOpen(true)}
            color={hasActiveFilters ? 'primary' : 'default'}
          >
            <FilterListIcon />
          </IconButton>
        </Box>

      </Box>

      {/* Drawer с фильтрами */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Box sx={{ width: 300, p: 3 }}>
          {/* Заголовок и кнопка закрытия */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h6">Фильтры</Typography>
            <IconButton onClick={() => setDrawerOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>

          {/* Фильтры */}
          <Stack spacing={3}>
            {/* Счет */}
            <FormControl fullWidth>
              <InputLabel>Счет</InputLabel>
              <Select
                value={localAccountId}
                label="Счет"
                size="small"
                onChange={handleLocalAccountChange}
                displayEmpty
              >
                <MenuItem value="default">По умолчанию</MenuItem>
                {accounts.map((account) => (
                  <MenuItem key={account.id} value={account.id}>
                    {account.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {/* Начальная дата */}
            <DatePicker
              label="Начальная дата"
              value={localStartDate}
              onChange={setLocalStartDate}
              slotProps={{
                textField: {
                  size: 'small',
                  fullWidth: true,
                },
              }}
            />

            {/* Конечная дата */}
            <DatePicker
              label="Конечная дата"
              value={localEndDate}
              onChange={setLocalEndDate}
              slotProps={{
                textField: {
                  size: 'small',
                  fullWidth: true,
                },
              }}
            />
          </Stack>

          {/* Кнопки */}
          <Stack direction="row" spacing={2} sx={{ mt: 4 }}>
            <Button
              variant="outlined"
              fullWidth
              onClick={handleReset}
            >
              Сбросить
            </Button>
            <Button
              variant="contained"
              fullWidth
              onClick={handleApply}
            >
              Применить
            </Button>
          </Stack>
        </Box>
      </Drawer>
    </Box>
  )
}
