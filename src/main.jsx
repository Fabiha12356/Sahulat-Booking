import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import Customerdashboard from './Components/Customerdashboard.jsx'
import Providerdashboard from './Components/Providerdashboard.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <BrowserRouter>
    <App />
    <Customerdashboard/>
    <Providerdashboard/>
   </BrowserRouter>
  </StrictMode>,
)
