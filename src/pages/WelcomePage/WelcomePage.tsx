import { Box, Typography } from '@mui/material'

const WelcomePage = () => {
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
        Добро пожаловать!
      </Typography>
      <Typography variant="body1" color="text.secondary">
        Пожалуйста, авторизуйтесь через Telegram для продолжения
      </Typography>
    </Box>
  )
}

export default WelcomePage
