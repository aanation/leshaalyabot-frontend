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

interface LimitsFiltersMobileProps {
  selectedAccountId: string
  onAccountChange: (accountId: string) => void
  selectedDate: Dayjs | null
  onDateChange: (date: Dayjs | null) => void
  accounts: AccountWithDefault[]
}

export const LimitsFiltersMobile = ({
  selectedAccountId,
  onAccountChange,
  selectedDate,
  onDateChange,
  accounts,
}: LimitsFiltersMobileProps) => {
  const [drawerOpen, setDrawerOpen] = useState(false)

  // Локальный стейт для drawer
  const [localAccountId, setLocalAccountId] = useState(selectedAccountId)
  const [localDate, setLocalDate] = useState(selectedDate)

  // Синхронизируем локальный стейт при открытии drawer
  useEffect(() => {
    if (drawerOpen) {
      setLocalAccountId(selectedAccountId)
      setLocalDate(selectedDate)
    }
  }, [drawerOpen, selectedAccountId, selectedDate])

  const handleLocalAccountChange = (event: SelectChangeEvent) => {
    setLocalAccountId(event.target.value)
  }

  const handleApply = () => {
    onAccountChange(localAccountId)
    onDateChange(localDate)
    setDrawerOpen(false)
  }

  const handleReset = () => {
    onAccountChange('default')
    onDateChange(null)
    setDrawerOpen(false)
  }

  const handleAccountDelete = () => {
    onAccountChange('default')
  }

  const handleDateDelete = () => {
    onDateChange(null)
  }

  const accountLabel =
    selectedAccountId === 'default'
      ? 'По умолчанию'
      : accounts.find((a) => a.id === selectedAccountId)?.name || 'Счет'

  // Проверка, применены ли какие-либо фильтры
  const hasActiveFilters =
    selectedAccountId !== 'default' ||
    selectedDate !== null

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

            {/* Дата */}
            {selectedDate && (
              <Chip
                color='info'
                label={formatFilterDate(selectedDate)}
                onDelete={handleDateDelete}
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

            {/* Дата */}
            <DatePicker
              label="Дата"
              value={localDate}
              onChange={setLocalDate}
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
