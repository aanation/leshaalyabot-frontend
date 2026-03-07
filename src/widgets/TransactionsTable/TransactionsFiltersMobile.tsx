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
import type { AccountWithDefault, Category } from '@/entities/Transaction'
import { formatFilterDate } from '@/shared/helpers'

interface TransactionsFiltersMobileProps {
  selectedCategory: string
  onCategoryChange: (category: string) => void
  selectedAccountId: string
  onAccountChange: (accountId: string) => void
  selectedType: string
  onTypeChange: (type: string) => void
  startDate: Dayjs | null
  onStartDateChange: (date: Dayjs | null) => void
  endDate: Dayjs | null
  onEndDateChange: (date: Dayjs | null) => void
  categories: Category[]
  accounts: AccountWithDefault[]
}

export const TransactionsFiltersMobile = ({
  selectedCategory,
  onCategoryChange,
  selectedAccountId,
  onAccountChange,
  selectedType,
  onTypeChange,
  startDate,
  onStartDateChange,
  endDate,
  onEndDateChange,
  categories,
  accounts,
}: TransactionsFiltersMobileProps) => {
  const [drawerOpen, setDrawerOpen] = useState(false)

  // Локальный стейт для drawer
  const [localCategory, setLocalCategory] = useState(selectedCategory)
  const [localAccountId, setLocalAccountId] = useState(selectedAccountId)
  const [localType, setLocalType] = useState(selectedType)
  const [localStartDate, setLocalStartDate] = useState(startDate)
  const [localEndDate, setLocalEndDate] = useState(endDate)

  // Синхронизируем локальный стейт при открытии drawer
  useEffect(() => {
    if (drawerOpen) {
      setLocalCategory(selectedCategory)
      setLocalAccountId(selectedAccountId)
      setLocalType(selectedType)
      setLocalStartDate(startDate)
      setLocalEndDate(endDate)
    }
  }, [drawerOpen, selectedCategory, selectedAccountId, selectedType, startDate, endDate])

  const handleLocalCategoryChange = (event: SelectChangeEvent) => {
    setLocalCategory(event.target.value)
  }

  const handleLocalAccountChange = (event: SelectChangeEvent) => {
    setLocalAccountId(event.target.value)
  }

  const handleLocalTypeChange = (event: SelectChangeEvent) => {
    setLocalType(event.target.value)
  }

  const handleApply = () => {
    onCategoryChange(localCategory)
    onAccountChange(localAccountId)
    onTypeChange(localType)
    onStartDateChange(localStartDate)
    onEndDateChange(localEndDate)
    setDrawerOpen(false)
  }

  const handleReset = () => {
    onCategoryChange('all')
    onAccountChange('default')
    onTypeChange('all')
    onStartDateChange(null)
    onEndDateChange(null)
    setDrawerOpen(false)
  }

  const handleCategoryDelete = () => {
    onCategoryChange('all')
  }

  const handleAccountDelete = () => {
    onAccountChange('default')
  }

  const handleTypeDelete = () => {
    onTypeChange('all')
  }

  const handleStartDateDelete = () => {
    onStartDateChange(null)
  }

  const handleEndDateDelete = () => {
    onEndDateChange(null)
  }

  const categoryLabel =
    selectedCategory === 'all'
      ? 'Все категории'
      : selectedCategory === 'null'
        ? 'Прочее'
        : categories.find((c) => c.id === selectedCategory)?.name || 'Категория'

  const accountLabel =
    selectedAccountId === 'default'
      ? 'По умолчанию'
      : accounts.find((a) => a.id === selectedAccountId)?.name || 'Счет'

  const typeLabel =
    selectedType === 'all'
      ? 'Все типы'
      : selectedType === 'expense'
        ? 'Расходы'
        : selectedType === 'topup'
          ? 'Пополнения'
          : 'Коррекции'

  // Проверка, применены ли какие-либо фильтры
  const hasActiveFilters =
    selectedCategory !== 'all' ||
    selectedAccountId !== 'default' ||
    selectedType !== 'all' ||
    startDate !== null ||
    endDate !== null

  return (
    <Box mb={1}>
      {/* Чипы с текущими фильтрами */}
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        gap={1}
      >
        <Stack direction="row" spacing={1} flexWrap="wrap" gap={1} alignItems="center">
          {/* Категория */}
          <Chip
            color='info'
            label={categoryLabel}
            onDelete={selectedCategory !== 'all' ? handleCategoryDelete : undefined}
            size="small"
          />

          {/* Счет */}
          {selectedAccountId !== 'default' && (
            <Chip
              color='info'
              label={accountLabel}
              onDelete={handleAccountDelete}
              size="small"
            />
          )}

          {/* Тип */}
          <Chip
            color='info'
            label={typeLabel}
            onDelete={selectedType !== 'all' ? handleTypeDelete : undefined}
            size="small"
          />

          {/* Дата от */}
          {startDate && (
            <Chip
              color='info'
              label={`От: ${formatFilterDate(startDate)}`}
              onDelete={handleStartDateDelete}
              size="small"
            />
          )}

          {/* Дата до */}
          {endDate && (
            <Chip
              color="info"
              label={`До: ${formatFilterDate(endDate)}`}
              onDelete={handleEndDateDelete}
              size="small"
            />
          )}
        </Stack>

        {/* Текст Фильтры */}
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Typography
            variant="caption"
            color={hasActiveFilters ? 'primary' : 'text.secondary'}
            sx={{ mr: 0 }}
          >
            Фильтры
          </Typography>

          {/* Кнопка открытия фильтров */}
          <IconButton
            size="small"
            onClick={() => setDrawerOpen(true)}
            color={hasActiveFilters ? 'primary' : 'default'}
          >
            <FilterListIcon />
          </IconButton>
        </Box>
      </Stack>

      {/* Drawer с фильтрами */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Box sx={{ width: 300, p: 2 }}>
          {/* Заголовок */}
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            mb={3}
          >
            <Typography variant="h6">Фильтры</Typography>
            <IconButton size="small" onClick={() => setDrawerOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Stack>

          {/* Форма фильтров */}
          <Stack spacing={3}>
            {/* Категория */}
            <FormControl fullWidth>
              <InputLabel>Категория</InputLabel>
              <Select
                value={localCategory}
                label="Категория"
                size="small"
                onChange={handleLocalCategoryChange}
              >
                <MenuItem value="all">Все категории</MenuItem>
                {categories.map((category) => (
                  <MenuItem key={category.id} value={category.id}>
                    {category.name}
                  </MenuItem>
                ))}
                <MenuItem value="null">Прочее</MenuItem>
              </Select>
            </FormControl>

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

            {/* Тип */}
            <FormControl fullWidth>
              <InputLabel>Тип</InputLabel>
              <Select
                value={localType}
                label="Тип"
                size="small"
                onChange={handleLocalTypeChange}
              >
                <MenuItem value="all">Все типы</MenuItem>
                <MenuItem value="expense">Расходы</MenuItem>
                <MenuItem value="topup">Пополнения</MenuItem>
                <MenuItem value="correction">Коррекции</MenuItem>
              </Select>
            </FormControl>

            {/* Дата от */}
            <DatePicker
              label="Дата от"
              value={localStartDate}
              onChange={setLocalStartDate}
              maxDate={localEndDate || undefined}
              slotProps={{
                textField: { size: 'small', fullWidth: true },
              }}
            />

            {/* Дата до */}
            <DatePicker
              label="Дата до"
              value={localEndDate}
              onChange={setLocalEndDate}
              minDate={localStartDate || undefined}
              slotProps={{
                textField: { size: 'small', fullWidth: true },
              }}
            />

            {/* Кнопки */}
            <Stack direction="row" spacing={2} mt={2}>
              <Button
                fullWidth
                variant="outlined"
                onClick={handleReset}
              >
                Сбросить
              </Button>
              <Button
                variant="contained"
                disableElevation
                fullWidth
                onClick={handleApply}
              >
                Применить
              </Button>
            </Stack>
          </Stack>
        </Box>
      </Drawer>
    </Box>
  )
}
