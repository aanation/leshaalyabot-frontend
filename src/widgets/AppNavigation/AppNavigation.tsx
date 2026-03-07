import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Toolbar,
  Box,
} from '@mui/material'
import { useNavigate, useLocation } from 'react-router-dom'
import { privateRoutes } from '@/app/routes'

interface AppNavigationProps {
  open: boolean
  onClose: () => void
}

export const AppNavigation = ({ open, onClose }: AppNavigationProps) => {
  const navigate = useNavigate()
  const location = useLocation()

  const handleNavigate = (path: string) => {
    navigate(path)
    onClose()
  }

  return (
    <Drawer anchor="left" open={open} onClose={onClose}>
      <Toolbar />
      <Box sx={{ width: 250 }} role="presentation">
        <List>
          {privateRoutes
            .filter((route) => route.showLink)
            .map((route) => (
              <ListItem key={route.to} disablePadding>
                <ListItemButton
                  selected={location.pathname === route.to}
                  onClick={() => handleNavigate(route.to)}
                >
                  {route.icon && (
                    <ListItemIcon>
                      {route.icon}
                    </ListItemIcon>
                  )}
                  <ListItemText primary={route.title} />
                </ListItemButton>
              </ListItem>
            ))}
        </List>
      </Box>
    </Drawer>
  )
}
