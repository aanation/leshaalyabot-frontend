import { Container, Typography, Box, CircularProgress } from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import { CreateLimitForm, type LimitFormValues } from '@/widgets/LimitsTable'
import { useGetLimit, useUpdateLimit } from '@/entities/Limit/api'
import { useGetAccounts, useGetCategories } from '@/entities/Transaction'
import { ROUTES_DICTIONARY } from '@/shared/constants'
import dayjs from 'dayjs'

const EditLimitPage = () => {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()

  const { data: limitData, isLoading: isLoadingLimit } = useGetLimit(id!)
  const { data: accountsData, isLoading: isLoadingAccounts } = useGetAccounts()
  const { data: categoriesData, isLoading: isLoadingCategories } = useGetCategories()
  const { mutate: updateLimit, isPending } = useUpdateLimit()

  const handleSubmit = (data: Parameters<typeof updateLimit>[0]['data']) => {
    if (!id) return

    updateLimit(
      { id, data },
      {
        onSuccess: () => {
          navigate(ROUTES_DICTIONARY.limitsManagement)
        },
        onError: (error) => {
          console.error('Failed to update limit:', error)
        },
      }
    )
  }

  const handleCancel = () => {
    navigate(ROUTES_DICTIONARY.limitsManagement)
  }

  if (isLoadingLimit || isLoadingAccounts || isLoadingCategories) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
          <CircularProgress />
        </Box>
      </Container>
    )
  }

  if (!limitData || !accountsData || !categoriesData) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Typography variant="h5" color="error">
          Ошибка загрузки данных
        </Typography>
      </Container>
    )
  }

  const accounts = accountsData.accounts.map((account) => ({
    ...account,
    isDefault: account.isDefault,
  }))

  // Преобразуем данные лимита в initialValues для формы
  const initialValues: Partial<LimitFormValues> = {
    name: limitData.name || '',
    account_id: limitData.account_id,
    start_date: dayjs(limitData.start_date),
    end_date: dayjs(limitData.end_date),
    total_expenses_limit: limitData.total_expenses_limit.toString(),
    warning_threshold: limitData.warning_threshold,
    categories: limitData.categories.map((cat) => ({
      tempId: cat.id,
      category_id: cat.category_id,
      amount_limit: cat.amount_limit.toString(),
    })),
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ mb: 3 }}>
        Редактирование лимита
      </Typography>
      <CreateLimitForm
        accounts={accounts}
        categories={categoriesData.categories}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        isLoading={isPending}
        initialValues={initialValues}
        mode="edit"
      />
    </Container>
  )
}

export default EditLimitPage
