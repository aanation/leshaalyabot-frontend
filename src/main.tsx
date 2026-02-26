import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Startup } from '@/app'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Startup />
  </StrictMode>,
)
