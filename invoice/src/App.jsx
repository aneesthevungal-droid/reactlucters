import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {BrowserRouter,Routes,Route}from'react-router-dom'
import Addinvoice from './Addinvoice'
import Editinvoice from './EditInvoice'

function App() {
 

  return (
    <>
    <BrowserRouter>
        <Routes>
            <Route path='/' element={<Addinvoice/>}/>
            <Route path='editinvoice' element={<Editinvoice/>}/>
        </Routes>
    
    </BrowserRouter>
    </>
  )
}

export default App
