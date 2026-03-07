import { Container, Typography } from '@mui/material'
import { LimitsTable } from '@/widgets/LimitsTable'

const LimitsManagementPage = () => {
  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ mb: 3 }}>
        Управление лимитами
      </Typography>
      <LimitsTable />
    </Container>
  )
}

export default LimitsManagementPage
