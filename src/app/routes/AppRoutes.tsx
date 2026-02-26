import { Navigate, Route, Routes } from 'react-router-dom'
import { loadingPage, publicRoutes, guestRoutes, privateRoutes } from './routes'
import { AppLayout, AuthLayout } from '@/app/layout'
import { DEFAULT_ROUTE } from '@/shared/constants'
import { useAuth } from '@/app/provider'
import { GuestOnlyRoute, PrivateRoute } from './RouteGuards'

export const AppRoutes = () => {
  const { status } = useAuth()

  if (status === 'loading') {
    return <AuthLayout>{loadingPage}</AuthLayout>
  }

  return (
    <Routes>
      {publicRoutes.map(({ caption, to, element, layoutProps }) => (
        <Route
          key={`public-${caption}-${to}`}
          path={to}
          element={<AuthLayout {...layoutProps}>{element}</AuthLayout>}
        />
      ))}

      {guestRoutes.map(({ caption, to, element, layoutProps }) => (
        <Route
          key={`guest-${caption}-${to}`}
          path={to}
          element={
            <GuestOnlyRoute>
              <AuthLayout {...layoutProps}>{element}</AuthLayout>
            </GuestOnlyRoute>
          }
        />
      ))}

      {privateRoutes.map(({ caption, to, element, layoutProps }) => (
        <Route
          key={`private-${caption}-${to}`}
          path={to}
          element={
            <PrivateRoute>
              <AppLayout {...layoutProps}>{element}</AppLayout>
            </PrivateRoute>
          }
        />
      ))}

      <Route path="*" element={<Navigate to={DEFAULT_ROUTE} replace />} />
    </Routes>
  )
}
