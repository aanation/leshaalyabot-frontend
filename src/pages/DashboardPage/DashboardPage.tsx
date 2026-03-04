import { Box, Typography, Container } from '@mui/material'

const DashboardPage = () => {
  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '60vh',
          textAlign: 'center',
        }}
      >
        <Typography variant="h3" component="h1" gutterBottom>
          Дашборд
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Скоро здесь будет дашборд с аналитикой
        </Typography>
      </Box>
    </Container>
  )
}

export default DashboardPage
