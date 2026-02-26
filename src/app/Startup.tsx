import { QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter } from 'react-router-dom'
import { Suspense } from 'react'
import { queryClient } from '@/shared/api'
import { AppRoutes } from './routes'
import { AuthProvider, ThemeProvider } from './provider'

export const Startup = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider initialContentReady={true}>
          <ThemeProvider>
            <Suspense fallback={null}>
              <AppRoutes />
            </Suspense>
          </ThemeProvider>
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  )
}
