import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Stack,
} from '@mui/material'
import type { Transaction, Category } from '@/entities/Transaction'
import { useUpdateTransaction } from '@/entities/Transaction'

interface EditTransactionModalProps {
  transaction: Transaction | null
  open: boolean
  onClose: () => void
  categories: Category[]
}

export const EditTransactionModal = ({
  transaction,
  open,
  onClose,
  categories,
}: EditTransactionModalProps) => {
  const { mutate: updateTransaction, isPending } = useUpdateTransaction()
  
  const [category, setCategory] = useState('')
  const [amount, setAmount] = useState('')
  const [comment, setComment] = useState('')

  // Инициализация значений при открытии и сброс при закрытии
  useEffect(() => {
    if (open && transaction) {
      // Если категории нет, используем 'null' как значение для "Прочее"
      setCategory(transaction.category?.id || 'null')
      // Для коррекций сохраняем знак, для остальных - абсолютное значение
      const initialAmount = transaction.type === 'correction' 
        ? transaction.amount.toString() 
        : Math.abs(transaction.amount).toString()
      setAmount(initialAmount)
      setComment(transaction.comment || '')
    } else if (!open) {
      // Сброс стейта при закрытии модалки
      setCategory('')
      setAmount('')
      setComment('')
    }
  }, [open, transaction])

  const handleSubmit = () => {
    if (!transaction) return

    const data: { categoryId?: string | null; amount?: number; comment?: string } = {}
    
    const currentCategoryId = transaction.category?.id || 'null'
    if (category !== currentCategoryId) {
      // Если выбрано 'Прочее', отправляем null
      data.categoryId = category === 'null' ? null : category
    }
    
    if (amount) {
      const newAmount = parseFloat(amount)
      if (!isNaN(newAmount) && Math.abs(newAmount) !== Math.abs(transaction.amount)) {
        // Пополнение всегда положительное
        if (transaction.type === 'topup') {
          data.amount = Math.abs(newAmount)
        }
        // Расход всегда отрицательный
        else if (transaction.type === 'expense') {
          data.amount = -Math.abs(newAmount)
        }
        // Коррекция учитывает знак пользователя
        else if (transaction.type === 'correction') {
          data.amount = newAmount
        }
      }
    }

    if (comment !== transaction.comment) {
      data.comment = comment
    }

    if (Object.keys(data).length > 0) {
      updateTransaction(
        { id: transaction.id, data },
        {
          onSuccess: () => {
            onClose()
          },
        }
      )
    } else {
      onClose()
    }
  }

  const canEditCategory = transaction?.type === 'expense'

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle>Редактировать транзакцию</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          {canEditCategory && (
            <FormControl fullWidth size="small">
              <InputLabel>Категория</InputLabel>
              <Select
                value={category}
                label="Категория"
                onChange={(e) => setCategory(e.target.value)}
              >
                <MenuItem value="null">Прочее</MenuItem>
                {categories.map((cat) => (
                  <MenuItem key={cat.id} value={cat.id}>
                    {cat.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}
          
          <TextField
            label="Сумма"
            type="number"
            fullWidth
            size="small"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            inputProps={{ 
              step: 0.01,
              ...(transaction?.type === 'correction' ? {} : { min: 0 })
            }}
            helperText={
              transaction?.type === 'correction' 
                ? 'Для коррекции можно использовать отрицательные числа' 
                : undefined
            }
          />

          <TextField
            label="Комментарий"
            fullWidth
            size="small"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            multiline
            rows={2}
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={isPending}>
          Отмена
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={isPending}
        >
          Сохранить
        </Button>
      </DialogActions>
    </Dialog>
  )
}
