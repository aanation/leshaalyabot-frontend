import { type PropsWithChildren } from 'react'
import { Box } from '@mui/material'

interface AppLayoutProps {
  noPaddings?: boolean
}

export const AppLayout = ({
  children,
  noPaddings = false,
}: PropsWithChildren<AppLayoutProps>) => {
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
