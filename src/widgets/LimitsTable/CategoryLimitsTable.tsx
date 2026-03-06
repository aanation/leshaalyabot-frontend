import {
  Box,
  Button,
  FormControl,
  IconButton,
  MenuItem,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import AddIcon from '@mui/icons-material/Add'
import CalculateIcon from '@mui/icons-material/Calculate'
import type { Category } from '@/entities/Transaction/types'

export interface CategoryLimit {
  tempId: string
  category_id: string | null
  amount_limit: string
}

interface CategoryLimitsTableProps {
  categories: Category[]
  categoryLimits: CategoryLimit[]
  onCategoryLimitsChange: (limits: CategoryLimit[]) => void
  onRecalculateTotal?: () => void
}

export const CategoryLimitsTable = ({
  categories,
  categoryLimits,
  onCategoryLimitsChange,
  onRecalculateTotal,
}: CategoryLimitsTableProps) => {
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

    onCategoryLimitsChange([
      ...categoryLimits,
      {
        tempId: `temp-${Date.now()}`,
        category_id: defaultCategoryId,
        amount_limit: '',
      },
    ])
  }

  const handleRemoveCategory = (tempId: string) => {
    onCategoryLimitsChange(categoryLimits.filter((c) => c.tempId !== tempId))
  }

  const handleCategoryChange = (tempId: string, categoryId: string) => {
    onCategoryLimitsChange(
      categoryLimits.map((c) =>
        c.tempId === tempId ? { ...c, category_id: categoryId === 'null' ? null : categoryId } : c
      )
    )
  }

  const handleAmountChange = (tempId: string, amount: string) => {
    onCategoryLimitsChange(
      categoryLimits.map((c) =>
        c.tempId === tempId ? { ...c, amount_limit: amount } : c
      )
    )
  }

  const selectedCategoryIds = categoryLimits.map((c) => c.category_id)
  const hasAvailableCategories =
    !selectedCategoryIds.includes(null) ||
    categories.some((cat) => !selectedCategoryIds.includes(cat.id))

  return (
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
          <Table
            size="small"
            sx={{
              '& .MuiTableCell-root': { borderBottom: 'none' },
              '& .MuiTableCell-root:first-of-type': { paddingLeft: 0 },
              '& .MuiTableCell-root:last-of-type': { paddingRight: 0 },
            }}
          >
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

                // Проверяем, выбрано ли "Прочее" в других строках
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
                          {!isNullSelected && <MenuItem value="null">Прочее</MenuItem>}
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
        {hasAvailableCategories && (
          <Button startIcon={<AddIcon />} size="small" onClick={handleAddCategory} variant="outlined">
            Добавить
          </Button>
        )}

        {categoryLimits.length > 0 && onRecalculateTotal && (
          <Button
            startIcon={<CalculateIcon />}
            size="small"
            onClick={onRecalculateTotal}
            variant="outlined"
          >
            Пересчитать лимит
          </Button>
        )}
      </Box>
    </Box>
  )
}
