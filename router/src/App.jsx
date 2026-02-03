import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import About from './About'
import Condact from './condact'
import Prodect from './prodect'
import Error from './Error'
import {BrowserRouter,Route,Routes} from "react-router-dom"
import Bags from './Bags'
import Bag from './Bag'
import Test from './Test'


function App() {
  const [count, setCount] = useState(0)

  return (
       <BrowserRouter>
        <nav style={{backgroundColor:"green", color: "white"}}>Logo</nav>
          <Routes>
              <Route  path='/' element={<About/>}/>
              <Route path='/prodect' element={<Prodect/>} />
              <Route path='/condact' element={<Condact/>} />
            
              <Route path='/bags' element={<Bags/>} />
              <Route path='/bag/:bagid' element={<Bag/>} />
              <Route path='/test' element={<Test/>}/>
              <Route path='*' element={<Error/>} />
               
          </Routes>
        
       <footer style={{backgroundColor:"green", color:"white"}}>Footer</footer>
       </BrowserRouter>
  )
}

export default App
