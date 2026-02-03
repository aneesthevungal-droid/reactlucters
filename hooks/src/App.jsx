
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useState , useReducer } from 'react'

function App() {

   // SYNTAX
    // let [statveriabl , setterfunction]=useState(initial value)
    let [count,setCount]=useState(0)

    function addCound () {
        setCount(count + 1)
      
    }
    function reduseCount(){
       setCount(count - 1)
    }
  return (
   
    <>
  
       <span>{count}</span>
       <button onClick={addCound}>+</button>
       <button onClick={reduseCount}>-</button>
    </>
  )
}

export default App
