import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react'

function App() {
  
 let [prodect ,setProdect]=useState({})


async function apicall() {
  
  const respons = await fetch('https://fakestoreapi.com/products/1')
  const data = await respons.json()
  console.log(data)
  setProdect(data)
}

useEffect(()=>{
  apicall()
},[])
  return (
    <>
       
       <h1>Prodect</h1>
       <p>{prodect.title}</p>
       <p>{prodect.description}</p>
       <img src={prodect.image}></img>
       <p>{prodect.category}</p>
    </>
  )
}

export default App
