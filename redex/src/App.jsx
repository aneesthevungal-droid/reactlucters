import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {useDispatch,useSelector} from 'react-redux'
import { addTodo } from '../store/futerers/todoSlice'

function App() {
  const [text,setText]=useState("")
  const todos=useSelector((state)=> state.todo.todos) 
  const dispatch=useDispatch()
  
  function handelText(){
    if(text==="")return
     dispatch(addTodo(text))
     setText("")
  }

  return (
    <>
    <div>
      <input type="text" value={text} onChange={(e)=>setText(e.target.value)} />
      <button onClick={()=>handelText()}>Add</button>
      <ul>
        {
          todos?.map((todo,index)=>{
            return(
              
              <li key={index}>{todo.text}</li>
              
            )
          })
        }
      </ul>
    </div>
    </>
  )
}

export default App
