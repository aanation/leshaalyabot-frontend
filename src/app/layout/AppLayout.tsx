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
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { useNavigate } from 'react-router-dom'
import { AppNavigation } from '@/widgets/AppNavigation'

interface AppLayoutProps extends BaseLayoutProps {
  noPaddings?: boolean
  title?: string
  showBackButton?: boolean
}

export const AppLayout = ({
  children,
  noPaddings = false,
  title = '',
  showBackButton = false,
}: PropsWithChildren<AppLayoutProps>) => {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const navigate = useNavigate()

  const handleDrawerToggle = () => {
    setDrawerOpen(!drawerOpen)
  }

  const handleBackClick = () => {
    navigate(-1)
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
          {showBackButton && (
            <IconButton
              color="inherit"
              aria-label="назад"
              edge="start"
              onClick={handleBackClick}
              sx={{ mr: 2 }}
            >
              <ArrowBackIcon />
            </IconButton>
          )}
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
