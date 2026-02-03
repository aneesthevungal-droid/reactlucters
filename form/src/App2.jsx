import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import * as yup from "yup"

function App() {
   let [name , setName]= useState("")
   let [email, setEmail] = useState("")
   let [password ,setPassword] = useState("")
   let [cpass, setCpass]= useState("")
  
   let emailRegex = /^(?!\.)(?!.*\.\.)([a-z0-9_'+\-\.]*)[a-z0-9_'+\-]@([a-z0-9][a-z0-9\-]*\.)+[a-z]{2,}$/i;


  const schema = yup.object({
       
    name : yup.string().required("Name Is Requird").min(3,"name Must Be atlees three cracters"),
    email : yup.string().required("email is Requird").email("invalid email"),
    

  })




  async  function validation (){
     
  try {
    await schema.validate({name,email})
  } catch (error) {
     console.log(error)
  }



  }


  return (
    <>
       <div className='wraper'>
        <h2>Sigh Up</h2>

        <label htmlFor="" >Name</label>
        <input type="text" value={name} onChange={(e)=> setName(e.target.value)}/>
        <label htmlFor="">Email</label>
        <input type="email" value={email} onChange={(e)=> setEmail(e.target.value)}/>
        <label htmlFor="">Password</label>
        <input type="password" name="" id="" value={password}  onChange={(e)=> setPassword(e.target.value)}/>
        <label htmlFor="">Conferm Password</label>
        <input type="password" name="" id=""  value={cpass} onChange={(e)=> setCpass(e.target.value)} />

        <button onClick={()=> validation()}>Submit</button>

       </div>

      
    </>
  )
}

export default App
