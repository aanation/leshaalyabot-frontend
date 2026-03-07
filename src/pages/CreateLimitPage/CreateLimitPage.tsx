import { Container, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { CreateLimitForm } from '@/widgets/LimitsTable/CreateLimitForm'
import { useGetAccounts, useGetCategories } from '@/entities/Transaction'
import { useCreateLimit } from '@/entities/Limit'
import { ROUTES_DICTIONARY } from '@/shared/constants'
import type { CreateExpenseLimitRequest } from '@/entities/Limit/types'

const CreateLimitPage = () => {
  const navigate = useNavigate()
  const { data: accountsData } = useGetAccounts()
  const { data: categoriesData } = useGetCategories()
  const createLimit = useCreateLimit()

  const handleSubmit = (data: CreateExpenseLimitRequest) => {
    createLimit.mutate(data, {
      onSuccess: () => {
        navigate(ROUTES_DICTIONARY.limitsManagement)
      },
      onError: (error) => {
        console.error('Failed to create limit:', error)
        // TODO: Показать уведомление об ошибке
      },
    })
  }

  const handleCancel = () => {
    navigate(ROUTES_DICTIONARY.limitsManagement)
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ mb: 3 }}>
        Создание лимита расходов
      </Typography>

      <CreateLimitForm
        accounts={accountsData?.accounts || []}
        categories={categoriesData?.categories || []}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        isLoading={createLimit.isPending}
      />
    </Container>
  )
}

export default CreateLimitPage
