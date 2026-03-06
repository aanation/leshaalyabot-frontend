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

interface LimitsFiltersDesktopProps {
  selectedAccountId: string
  onAccountChange: (accountId: string) => void
  selectedDate: Dayjs | null
  onDateChange: (date: Dayjs | null) => void
  accounts: AccountWithDefault[]
}

export const LimitsFiltersDesktop = ({
  selectedAccountId,
  onAccountChange,
  selectedDate,
  onDateChange,
  accounts,
}: LimitsFiltersDesktopProps) => {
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

      {/* Дата */}
      <DatePicker
        label="Дата"
        value={selectedDate}
        onChange={onDateChange}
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
