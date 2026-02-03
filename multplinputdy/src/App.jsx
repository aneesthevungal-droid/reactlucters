import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
   const [formFeald,setFormFeald]=useState([
       {name:"", age:""},
       ])
  const handelFormChing =(e,index)=>{
   let data=[...formFeald]
   data[index][e.target.name]= e.target.value
   setFormFeald(data)

  }
  const submit =(e)=>{
    e.preventDefault()
    console.log(formFeald)
  }
  const addFeld=()=>{
    let object ={
      name:"",
      age:"",
      
    } 
    setFormFeald([...formFeald,object])
  }
  const removFeald=(index)=>{
   let data = [...formFeald]
   data.splice(index,1)
   setFormFeald(data)
  }
  
  return (
    <>
     <div className='app'>
      <form onSubmit={submit}>
      {formFeald.map((form,index)=>{
        return(
         <div key={index}>
        <input type="text" name="name" id="" placeholder='name'  onChange={e=> handelFormChing(e,index)} value={form.name}/>
        <input type="text" name="age" id="" placeholder='age' onChange={e=> handelFormChing(e,index)} value={form.age}/>
        <button onClick={()=> removFeald(index)}>Remove</button>
      </div>
        )
      })}
      </form>
     
      <button onClick={addFeld}>addMor</button>
      <br />
      <button onClick={submit}>submit</button>
     </div>
    </>
  )
}

export default App
