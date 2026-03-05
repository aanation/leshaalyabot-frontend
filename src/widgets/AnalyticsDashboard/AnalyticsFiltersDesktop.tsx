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
import type { AccountWithDefault } from '@/entities/Transaction'

interface AnalyticsFiltersDesktopProps {
  selectedAccountId: string
  onAccountChange: (accountId: string) => void
  startDate: Dayjs | null
  onStartDateChange: (date: Dayjs | null) => void
  endDate: Dayjs | null
  onEndDateChange: (date: Dayjs | null) => void
  accounts: AccountWithDefault[]
}

export const AnalyticsFiltersDesktop = ({
  selectedAccountId,
  onAccountChange,
  startDate,
  onStartDateChange,
  endDate,
  onEndDateChange,
  accounts,
}: AnalyticsFiltersDesktopProps) => {
  const handleAccountChange = (event: SelectChangeEvent) => {
    onAccountChange(event.target.value)
  }

  return (
    <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
      {/* Счет */}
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

      {/* Начальная дата */}
      <DatePicker
        label="Начальная дата"
        value={startDate}
        onChange={onStartDateChange}
        slotProps={{
          textField: {
            size: 'small',
            sx: { minWidth: 200 },
          },
        }}
      />

      {/* Конечная дата */}
      <DatePicker
        label="Конечная дата"
        value={endDate}
        onChange={onEndDateChange}
        slotProps={{
          textField: {
            size: 'small',
            sx: { minWidth: 200 },
          },
        }}
      />
    </Stack>
  )
}
