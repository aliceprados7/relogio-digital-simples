import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Relogio } from './App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Relogio />
  </StrictMode>,
)
