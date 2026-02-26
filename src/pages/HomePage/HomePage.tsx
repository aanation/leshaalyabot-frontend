import { Box, Typography, Button } from '@mui/material'
import { useAuth } from '@/app/provider'

const HomePage = () => {
  const { profile, logout } = useAuth()

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        gap: 3,
        textAlign: 'center',
        padding: 2,
      }}
    >
      <Typography variant="h3" component="h1">
        Главная страница
      </Typography>
      {profile && (
        <Box>
          <Typography variant="h6">
            Привет, {profile.firstName}!
          </Typography>
          {profile.username && (
            <Typography variant="body2" color="text.secondary">
              @{profile.username}
            </Typography>
          )}
        </Box>
      )}
      <Button variant="outlined" onClick={logout}>
        Выйти
      </Button>
    </Box>
  )
}

export default HomePage
