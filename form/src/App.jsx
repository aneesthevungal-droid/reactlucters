import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
   let [name , setName]= useState("")
   let [email, setEmail] = useState("")
   let [password ,setPassword] = useState("")
   let [cpass, setCpass]= useState("")
   let [namerr,setNameerr]= useState("")
   let [paserr , setPaserr]= useState("")
   let [cpassErr, setCpassErr] = useState("")
   let [names, setNames]= useState("")
   let [snameerr, setSnameerr]= useState("")
   let [nameyt ,SetNmaeEyt]= useState("")
  
   let emailRegex = /^(?!\.)(?!.*\.\.)([a-z0-9_'+\-\.]*)[a-z0-9_'+\-]@([a-z0-9][a-z0-9\-]*\.)+[a-z]{2,}$/i;







  function validation (e){
    e.preventDefault()

    if(name.trim().length <=3){
      // alert("name must be of three caracters")
      setNameerr("Name Must Be Atleest Thre Caeacters")
      return
    }else if(name.trim().length >15){
         setNameerr("nam not allowed morthan 50 catacter")
    }else{
      setNameerr("")
    }
    // if(emailRegex.test(email)){
    //   alert("email invalid")
    //   return
    // }
    
    if(password.trim().length < 8 ){
      // alert("invalid Passweord")
      setPaserr("Password Must morthan 8 caracter")

      return
    }else if(password.trim().length >16){
        setPaserr("password Must Lesthan 16 Caracter")
    }
    else{
      setPaserr("")
    }

    if(password.trim() !== cpass.trim()){
      // alert("passwerd Not Maching")
      setCpassErr("password DosNot Mach ")
      return
    }else{
      setCpassErr("")
    }

   
  }

  function nameValidation(e){
     const valuename = e.target.value
    if(valuename.trim().length <3  ){
      setSnameerr("nam must be Morthan 3 caracter")
     
      
    }else if(valuename.trim().length >3 ){
        setSnameerr("")
      
      

    }else if(valuename.trim().length > 8){
             SetNmaeEyt("kllllll") 
    }else{
     setNames(valuename)
   
    }


    console.log(valuename)


  }


 




  return (
    <>
       <div className='wraper'>
        <h2>Sigh Up</h2>
        <form action="">
        <label htmlFor="" >Name</label>
        <input type="text"  onChange={(e)=> setName(e.target.value)}/>
        <p>{namerr}</p>
        <label htmlFor="">Email</label>
        <p>{}</p>
        <input type="email" value={email} onChange={(e)=> setEmail(e.target.value)}/>
        <label htmlFor="">Password</label>
       
        <input type="password" name="" id="" value={password}  onChange={(e)=> setPassword(e.target.value)}/>
         <p>{paserr}</p>
        <label htmlFor="">Conferm Password</label>
        <input type="password" name="" id=""  value={cpass} onChange={(e)=> setCpass(e.target.value)} />
        <p>{cpassErr}</p>

        <button  onClick={(e)=> validation(e)}>Submit</button>
        </form>
       </div>
      <div>
        <p>{name}</p>
      </div>
      
       



       <div className='wraper'>
        <h2>Sigh Up</h2>
        <form action="">
        <label htmlFor="" >Name</label>
        <input type="text"  onChange={nameValidation}/>
        <p>{snameerr }</p>
        <p>{ nameyt }</p>
        <label htmlFor="">Email</label>
        <p>{}</p>
        <input type="email" value={email} />
        <label htmlFor="">Password</label>
       
        <input type="password" name="" id=""  />
         <p>{paserr}</p>
        <label htmlFor="">Conferm Password</label>
        <input type="password" name="" id=""  />
        <p>{cpassErr}</p>

        <button  onClick={(e)=> validation(e)}>Submit</button>

        </form>

        <h3>{names}</h3>
       </div>

      











    </>
  )
}

export default App
