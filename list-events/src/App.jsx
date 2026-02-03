import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let name = "muhammad anees"
  let Students = ["anees","sachin","ashok","jerin","anjala","divya"]
  let obj = [
    {name : "Muhammad anees"},
    {name:"sachim"},
    {name: "ashok"},
    {name :"jerin"},
    {name:"anjala"}
  ]
  
 function hai (names){
    
    alert(` ha ${names}`)
    
      
 }


  return (
    <>
     
     <h1>List And Events</h1>
     <br/>
     <h2>Veriabels Useing Methed</h2>
     <br/>
     {name}
     <h2>List </h2>
    <ul>
      {
        Students.map((student)=>{
          return(
               <li>{student}</li>
          )
         
        })
      }
    </ul>
    <h2>Object</h2>
    <>
         {
      obj.map((valu,index)=>{
        return(
          <p>{index}{valu.name}</p>
        )
      })
    }
    </>
       {
      obj.map((valu)=>{
        return(
          <button onClick={()=>hai(valu.name)}>{valu.name}</button>
          
        )
      })
    }
     
  
    </>
  )
}

export default App
