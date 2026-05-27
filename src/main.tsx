import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/breakpoints.css'
import './styles/mobile-layout.css'
import './styles/chrome-ui.css'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
