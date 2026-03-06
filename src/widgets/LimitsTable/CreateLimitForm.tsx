import { useState, useEffect } from 'react'
import {
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Stack,
  Divider,
} from '@mui/material'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import type { Dayjs } from 'dayjs'
import dayjs from 'dayjs'
import 'dayjs/locale/ru'
import type { Category } from '@/entities/Transaction/types'
import type { AccountWithDefault } from '@/entities/Transaction'
import { CategoryLimitsTable, type CategoryLimit } from './CategoryLimitsTable'

export interface LimitFormValues {
  name: string
  account_id: string
  start_date: Dayjs | null
  end_date: Dayjs | null
  total_expenses_limit: string
  warning_threshold: number | null
  categories: CategoryLimit[]
}

interface CreateLimitFormProps {
  accounts: AccountWithDefault[]
  categories: Category[]
  onSubmit: (data: {
    account_id?: string
    start_date: string
    end_date: string
    total_expenses_limit: number
    warning_threshold: number | null
    name: string | null
    categories: Array<{
      category_id: string | null
      amount_limit: number
    }>
  }) => void
  onCancel: () => void
  isLoading?: boolean
  initialValues?: Partial<LimitFormValues>
  mode?: 'create' | 'edit'
  submitButtonText?: string
}

export const CreateLimitForm = ({
  accounts,
  categories,
  onSubmit,
  onCancel,
  isLoading = false,
  initialValues,
  mode = 'create',
  submitButtonText,
}: CreateLimitFormProps) => {
  const [name, setName] = useState(initialValues?.name || '')
  const [accountId, setAccountId] = useState(initialValues?.account_id || '')
  const [startDate, setStartDate] = useState<Dayjs | null>(initialValues?.start_date || dayjs())
  const [endDate, setEndDate] = useState<Dayjs | null>(initialValues?.end_date || dayjs().add(1, 'month'))
  const [totalLimit, setTotalLimit] = useState(initialValues?.total_expenses_limit || '')
  const [warningThreshold, setWarningThreshold] = useState<number | null>(initialValues?.warning_threshold ?? 80)
  const [categoryLimits, setCategoryLimits] = useState<CategoryLimit[]>(initialValues?.categories || [])
  const [recalcTotalLimit, setRecalcTotalLimit] = useState(!initialValues?.total_expenses_limit)

  // Автоматический пересчет общего лимита
  useEffect(() => {
    if (recalcTotalLimit) {
      const total = categoryLimits.reduce((sum, c) => {
        const amount = parseFloat(c.amount_limit)
        return sum + (isNaN(amount) ? 0 : amount)
      }, 0)
      setTotalLimit(total > 0 ? total.toString() : '')
    }
  }, [categoryLimits, recalcTotalLimit])

  const handleRecalculateTotalLimit = () => {
    setRecalcTotalLimit(true)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!startDate || !endDate || !totalLimit) {
      return
    }

    const parsedTotalLimit = parseFloat(totalLimit)
    if (isNaN(parsedTotalLimit) || parsedTotalLimit <= 0) {
      return
    }

    const parsedCategories = categoryLimits
      .filter((c) => c.amount_limit && parseFloat(c.amount_limit) > 0)
      .map((c) => ({
        category_id: c.category_id,
        amount_limit: parseFloat(c.amount_limit),
      }))

    onSubmit({
      account_id: accountId || undefined,
      start_date: startDate.startOf('day').toISOString(),
      end_date: endDate.endOf('day').toISOString(),
      total_expenses_limit: parsedTotalLimit,
      warning_threshold: warningThreshold,
      name: name || null,
      categories: parsedCategories,
    })
  }

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="ru">
      <Box component="form" onSubmit={handleSubmit}>
        <Stack spacing={3}>
          {/* Название лимита */}
          <TextField
            label="Название лимита"
            value={name}
            onChange={(e) => setName(e.target.value)}
            fullWidth
            size="small"
          />

          {/* Счет */}
          <FormControl fullWidth size="small">
            <InputLabel>Счет</InputLabel>
            <Select
              value={accountId}
              label="Счет"
              onChange={(e) => setAccountId(e.target.value)}
            >
              {accounts.map((account) => (
                <MenuItem key={account.id} value={account.id}>
                  {account.name} {account.isDefault && '(по умолчанию)'}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Даты */}
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}>
            <DatePicker
              label="Дата начала"
              value={startDate}
              onChange={setStartDate}
              maxDate={endDate || undefined}
              slotProps={{
                textField: {
                  fullWidth: true,
                  required: true,
                  size: 'small',
                },
              }}
            />
            <DatePicker
              label="Дата окончания"
              value={endDate}
              onChange={setEndDate}
              minDate={startDate || undefined}
              slotProps={{
                textField: {
                  fullWidth: true,
                  required: true,
                  size: 'small',
                },
              }}
            />
          </Box>

          {/* Общий лимит расходов */}
          <TextField
            label="Общий лимит расходов"
            type="number"
            value={totalLimit}
            onChange={(e) => {
              setTotalLimit(e.target.value)
              setRecalcTotalLimit(false)
            }}
            required
            fullWidth
            size="small"
            inputProps={{ min: 0.01, step: 0.01 }}
          />

          {/* Порог предупреждения */}
          <FormControl fullWidth size="small">
            <InputLabel>Порог предупреждения</InputLabel>
            <Select<number | ''>
              value={warningThreshold ?? ''}
              label="Порог предупреждения"
              onChange={(e) => {
                const value = e.target.value
                setWarningThreshold(value === '' ? null : value as number)
              }}
            >
              <MenuItem value="">Не установлен</MenuItem>
              <MenuItem value={50}>50 %</MenuItem>
              <MenuItem value={60}>60 %</MenuItem>
              <MenuItem value={70}>70 %</MenuItem>
              <MenuItem value={80}>80 %</MenuItem>
              <MenuItem value={90}>90 %</MenuItem>
              <MenuItem value={95}>95 %</MenuItem>
            </Select>
          </FormControl>

          {/* Лимиты по категориям */}
          <CategoryLimitsTable
            categories={categories}
            categoryLimits={categoryLimits}
            onCategoryLimitsChange={setCategoryLimits}
            onRecalculateTotal={handleRecalculateTotalLimit}
          />

          <Divider />

          {/* Кнопки */}
          <Stack direction="row" spacing={2} justifyContent="flex-end">
            <Button onClick={onCancel} disabled={isLoading}>
              Отмена
            </Button>
            <Button type="submit" variant="contained" disabled={isLoading}>
              {submitButtonText || (mode === 'edit' ? 'Сохранить' : 'Создать лимит')}
            </Button>
          </Stack>
        </Stack>
      </Box>
    </LocalizationProvider>
  )
}
