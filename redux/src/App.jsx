import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import{useDispatch,useSelector} from 'react-redux'
import { addTodo,setInputValue,setTodo,deleteTodo} from './Store/Rooms/TodoSlice'

function App() {

  const [edit,setEdit]=useState(null)

  const todoData=useSelector((data)=> data.todo.todos )
   const dispach=useDispatch()
   const inputValues =useSelector((data)=> data.todo.inputValue)
  

  function handelInsert(){
    if(inputValues==="")return
    dispach(addTodo(inputValues))
    dispach(setInputValue(""))
 }
 function handelClear(){
     dispach(setTodo([]))  

 }


  return (
  <div>
     <div>
      <input type="text" value={inputValues}  onChange={(e)=> dispach(setInputValue(e.target.value))}/>
      <button onClick={handelInsert}>Add</button>
      <button onClick={handelClear}>Reset</button>

      <ul>
        {
          todoData?.map((list,index)=>{
            return(
              <li key={index}>{edit?<span><input type='text' placeholder='ender' value={list.text}/></span>:list.text}<button onClick={()=>setEdit(list.id)}>Edit</button><button  onClick={()=> dispach(deleteTodo(list.id))}>Delet</button></li>
            )
          })
        }
      </ul>
     </div>

  </div>
  )
}

export default App
