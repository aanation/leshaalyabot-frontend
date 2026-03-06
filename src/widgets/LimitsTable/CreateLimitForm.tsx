import { useState, useEffect } from 'react'
import {
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Stack,
  Divider,
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import AddIcon from '@mui/icons-material/Add'
import CalculateIcon from '@mui/icons-material/Calculate'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import type { Dayjs } from 'dayjs'
import dayjs from 'dayjs'
import 'dayjs/locale/ru'
import type { Category } from '@/entities/Transaction/types'
import type { AccountWithDefault } from '@/entities/Transaction'

interface CategoryLimit {
  tempId: string
  category_id: string | null
  amount_limit: string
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
}

export const CreateLimitForm = ({
  accounts,
  categories,
  onSubmit,
  onCancel,
  isLoading = false,
}: CreateLimitFormProps) => {
  const [name, setName] = useState('')
  const [accountId, setAccountId] = useState('')
  const [startDate, setStartDate] = useState<Dayjs | null>(dayjs())
  const [endDate, setEndDate] = useState<Dayjs | null>(dayjs().add(1, 'month'))
  const [totalLimit, setTotalLimit] = useState('')
  const [warningThreshold, setWarningThreshold] = useState<number | null>(80)
  const [categoryLimits, setCategoryLimits] = useState<CategoryLimit[]>([])
  const [recalcTotalLimit, setRecalcTotalLimit] = useState(true)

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

  const handleAddCategory = () => {
    // Получаем список уже выбранных категорий
    const selectedCategoryIds = categoryLimits.map((c) => c.category_id)

    // Находим первую доступную категорию
    let defaultCategoryId: string | null = null

    // Сначала проверяем, доступно ли "null" (Прочее)
    if (!selectedCategoryIds.includes(null)) {
      defaultCategoryId = null
    } else {
      // Иначе берем первую доступную категорию из списка
      const availableCategory = categories.find((cat) => !selectedCategoryIds.includes(cat.id))
      defaultCategoryId = availableCategory?.id || null
    }

    setCategoryLimits([
      ...categoryLimits,
      {
        tempId: `temp-${Date.now()}`,
        category_id: defaultCategoryId,
        amount_limit: '',
      },
    ])
  }

  const handleRemoveCategory = (tempId: string) => {
    setCategoryLimits(categoryLimits.filter((c) => c.tempId !== tempId))
  }

  const handleCategoryChange = (tempId: string, categoryId: string) => {
    setCategoryLimits(
      categoryLimits.map((c) =>
        c.tempId === tempId ? { ...c, category_id: categoryId === 'null' ? null : categoryId } : c
      )
    )
  }

  const handleAmountChange = (tempId: string, amount: string) => {
    setCategoryLimits(
      categoryLimits.map((c) =>
        c.tempId === tempId ? { ...c, amount_limit: amount } : c
      )
    )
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
          <Box>
            <Typography variant="h6" gutterBottom>
              Лимиты по категориям
            </Typography>

            {!categoryLimits.length ? (
              <Typography mb={2} variant="body2">
                Лимиты по категориям не заданы
              </Typography>
            ) : null}

            {categoryLimits.length > 0 && (
              <TableContainer sx={{ mb: 3 }}>
                <Table size="small" sx={{
                  '& .MuiTableCell-root': { borderBottom: 'none' },
                  '& .MuiTableCell-root:first-of-type': { paddingLeft: 0 },
                  '& .MuiTableCell-root:last-of-type': { paddingRight: 0 }
                }}>
                  <TableHead>
                    <TableRow>
                      <TableCell>Категория</TableCell>
                      <TableCell>Лимит</TableCell>
                      <TableCell align="center"></TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {categoryLimits.map((categoryLimit) => {
                      // Получаем список уже выбранных категорий (кроме текущей строки)
                      const selectedCategoryIds = categoryLimits
                        .filter((c) => c.tempId !== categoryLimit.tempId)
                        .map((c) => c.category_id)

                      // Фильтруем доступные категории
                      const availableCategories = categories.filter(
                        (cat) => !selectedCategoryIds.includes(cat.id)
                      )

                      // Проверяем, выбрано ли "Неклассифицированные" в других строках
                      const isNullSelected = selectedCategoryIds.includes(null)

                      return (
                        <TableRow key={categoryLimit.tempId}>
                          <TableCell>
                            <FormControl fullWidth size="small">
                              <Select
                                size="small"
                                value={categoryLimit.category_id ?? 'null'}
                                onChange={(e) =>
                                  handleCategoryChange(categoryLimit.tempId, e.target.value)
                                }
                              >
                                {!isNullSelected && (
                                  <MenuItem value="null">Прочее</MenuItem>
                                )}
                                {availableCategories.map((category) => (
                                  <MenuItem key={category.id} value={category.id}>
                                    {category.name}
                                  </MenuItem>
                                ))}
                              </Select>
                            </FormControl>
                          </TableCell>
                          <TableCell>
                            <TextField
                              type="number"
                              value={categoryLimit.amount_limit}
                              onChange={(e) =>
                                handleAmountChange(categoryLimit.tempId, e.target.value)
                              }
                              size="small"
                              fullWidth
                              inputProps={{ min: 0.01, step: 0.01, size: 'small' }}
                            />
                          </TableCell>
                          <TableCell align="center">
                            <IconButton
                              size="small"
                              color="error"
                              onClick={() => handleRemoveCategory(categoryLimit.tempId)}
                            >
                              <DeleteIcon />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            )}

            <Box sx={{ display: 'flex', gap: 2 }}>
              {/* Показываем кнопку только если есть доступные категории */}
              {(() => {
                const selectedCategoryIds = categoryLimits.map((c) => c.category_id)
                const hasAvailableCategories =
                  !selectedCategoryIds.includes(null) ||
                  categories.some((cat) => !selectedCategoryIds.includes(cat.id))

                return hasAvailableCategories && (
                  <Button
                    startIcon={<AddIcon />}
                    size='small'
                    onClick={handleAddCategory}
                    variant="outlined"
                  >
                    Добавить
                  </Button>
                )
              })()}

              {categoryLimits.length > 0 && (
                <Button
                  startIcon={<CalculateIcon />}
                  size='small'
                  onClick={handleRecalculateTotalLimit}
                  variant="outlined"
                >
                  Пересчитать лимит
                </Button>
              )}
            </Box>
          </Box>

          <Divider />

          {/* Кнопки */}
          <Stack direction="row" spacing={2} justifyContent="flex-end">
            <Button onClick={onCancel} disabled={isLoading}>
              Отмена
            </Button>
            <Button type="submit" variant="contained" disabled={isLoading}>
              Создать лимит
            </Button>
          </Stack>
        </Stack>
      </Box>
    </LocalizationProvider>
  )
}
