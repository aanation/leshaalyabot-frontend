import { Navigate } from 'react-router-dom'
import { useAuth } from '@/app/provider'
import { PRIVATE_DEFAULT_ROUTE, DEFAULT_ROUTE } from '@/shared/constants'

export const GuestOnlyRoute = ({ children }: { children: React.ReactNode }) => {
  const { status } = useAuth()

  switch (status) {
    case 'loading':
      return null
    case 'guest':
      return <>{children}</>
    case 'user':
      return <Navigate to={PRIVATE_DEFAULT_ROUTE} replace />
    default:
      return null
  }
}

export const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const { status } = useAuth()

  switch (status) {
    case 'loading':
      return null
    case 'guest':
      return <Navigate to={DEFAULT_ROUTE} replace />
    case 'user':
      return <>{children}</>
    default:
      return null
  }
}
