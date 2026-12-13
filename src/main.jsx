import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import focuslockLogo from './focuslockLogo'
import './styles.css'

document.querySelector('link[rel="icon"]').href = focuslockLogo

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
