import { Box, Typography, Button, Container, Stack } from '@mui/material'
import { useAuth } from '@/app/provider'
import { TransactionsTable } from '@/widgets/TransactionsTable'

const HomePage = () => {
  const { profile, logout } = useAuth()

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Stack spacing={3}>
        {/* Заголовок */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Box>
            <Typography variant="h4" component="h1" gutterBottom>
              Транзакции
            </Typography>
            {profile && (
              <Typography variant="body2" color="text.secondary">
                {profile.firstName}
                {profile.username && ` (@${profile.username})`}
              </Typography>
            )}
          </Box>
          <Button variant="outlined" onClick={logout}>
            Выйти
          </Button>
        </Box>

        {/* Таблица транзакций */}
        <TransactionsTable />
      </Stack>
    </Container>
  )
}

export default HomePage
