import {
  Stack,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  type SelectChangeEvent,
} from '@mui/material'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import type { Dayjs } from 'dayjs'
import type { AccountWithDefault, Category } from '@/entities/Transaction'

interface TransactionsFiltersDesktopProps {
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

export const TransactionsFiltersDesktop = ({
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
}: TransactionsFiltersDesktopProps) => {
  const handleCategoryChange = (event: SelectChangeEvent) => {
    onCategoryChange(event.target.value)
  }

  const handleAccountChange = (event: SelectChangeEvent) => {
    onAccountChange(event.target.value)
  }

  const handleTypeChange = (event: SelectChangeEvent) => {
    onTypeChange(event.target.value)
  }

  return (
    <Stack mb={3} spacing={2} direction="row">
      <FormControl sx={{ minWidth: 200 }}>
        <InputLabel>Категория</InputLabel>
        <Select
          value={selectedCategory}
          label="Категория"
          size="small"
          onChange={handleCategoryChange}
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

      <FormControl sx={{ minWidth: 200 }}>
        <InputLabel>Счет</InputLabel>
        <Select
          value={selectedAccountId}
          label="Счет"
          size="small"
          onChange={handleAccountChange}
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

      <FormControl sx={{ minWidth: 200 }}>
        <InputLabel>Тип</InputLabel>
        <Select
          value={selectedType}
          label="Тип"
          size="small"
          onChange={handleTypeChange}
        >
          <MenuItem value="all">Все типы</MenuItem>
          <MenuItem value="expense">Расходы</MenuItem>
          <MenuItem value="topup">Пополнения</MenuItem>
          <MenuItem value="correction">Коррекции</MenuItem>
        </Select>
      </FormControl>

      <DatePicker
        label="Дата от"
        value={startDate}
        onChange={onStartDateChange}
        maxDate={endDate || undefined}
        slotProps={{
          textField: { size: 'small' },
        }}
      />

      <DatePicker
        label="Дата до"
        value={endDate}
        onChange={onEndDateChange}
        minDate={startDate || undefined}
        slotProps={{
          textField: { size: 'small' },
        }}
      />
    </Stack>
  )
}
