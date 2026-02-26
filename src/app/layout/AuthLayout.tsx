import { type PropsWithChildren } from 'react'
import { Box } from '@mui/material'

interface AuthLayoutProps {
  noPaddings?: boolean
}

export const AuthLayout = ({
  children,
  noPaddings = false,
}: PropsWithChildren<AuthLayoutProps>) => {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        padding: noPaddings ? 0 : 2,
      }}
    >
      {children}
    </Box>
  )
}
