import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


 async function App() {
    
  let name = "Muhammad Anees"
  let num1 = 10
  let num2 = 20
  let students = ["anees","sachin","ashok","jerin","anjala"]
 
  return (
    <>
      <h1>List And Events</h1>
      <h5>Veriabl using WAY iN react</h5>
      {name}
      <br></br>
      {num1 + num2}
      <br/>

      <h2>List </h2>
      <h4>Student</h4>
      <br/>
      {
        students.map((student)=>{
              return(
                     <p>{student}</p>
              )
        })
      }
      <h2>object </h2>
      hai
    </>
  )
}

export default App
