import { type PropsWithChildren, useState } from 'react'
import type { BaseLayoutProps } from './types'
import {
  Box,
  AppBar,
  Toolbar,
  IconButton,
  Typography,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import { AppNavigation } from '@/widgets/AppNavigation'

interface AppLayoutProps extends BaseLayoutProps {
  noPaddings?: boolean
  title?: string
}

export const AppLayout = ({
  children,
  noPaddings = false,
  title = '',
}: PropsWithChildren<AppLayoutProps>) => {
  const [drawerOpen, setDrawerOpen] = useState(false)

  const handleDrawerToggle = () => {
    setDrawerOpen(!drawerOpen)
  }

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar position="fixed">
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div">
            {title}
          </Typography>
        </Toolbar>
      </AppBar>

      <AppNavigation open={drawerOpen} onClose={() => setDrawerOpen(false)} />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minHeight: '100vh',
          padding: noPaddings ? 0 : 1,
          paddingTop: noPaddings ? 0 : '40px',
        }}
      >
        <Toolbar />
        {children}
      </Box>
    </Box>
  )
}
