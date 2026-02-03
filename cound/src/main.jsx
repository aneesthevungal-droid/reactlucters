import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App5 from './App5.jsx'
import InvoiceApp from './Invoice.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App5 /> */}
    <InvoiceApp/>
  </StrictMode>,
)
