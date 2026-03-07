import { Container, Typography, Box, CircularProgress } from '@mui/material'
import { useParams } from 'react-router-dom'
import { useGetLimitStatus } from '@/entities/Limit/api'
import { LimitStatusView } from '@/widgets/LimitStatusView'

const LimitStatusPage = () => {
  const { id } = useParams<{ id: string }>()
  const { data: statusData, isLoading, error } = useGetLimitStatus(id!)

  if (!id) {
    return null
  }

  if (isLoading || !statusData) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
          <CircularProgress />
        </Box>
      </Container>
    )
  }

  if (error) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Typography variant="h5" color="error">
          Ошибка загрузки данных
        </Typography>
      </Container>
    )
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Статус лимита расходов
      </Typography>
      <LimitStatusView status={statusData.data} account={statusData.account} />
    </Container>
  )
}

export default LimitStatusPage
