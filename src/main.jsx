import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ConnectMatrix from './ConnectMatrix';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ConnectMatrix />
  </StrictMode>,
)
