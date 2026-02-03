import { useState } from "react";
import { data, useNavigate } from "react-router-dom";
import {useDispatch,useSelector}from 'react-redux'
import {addInvoice} from './Store/Sise/InvoiceData'

function Addinvoice(){
    const [formfeald,setFormFeald]=useState([
        { id:Date.now(),name:"", age:"",place:""}
    ])
    
    const handelChinges=(e,index)=>{
       let data=[...formfeald]
       data[index][e.target.name]=e.target.value
       setFormFeald(data)
    }
    const addObject=()=>{
        const obj={
            id:Date.now(),
            name:"",
            age:"",
            place:""
        }

        setFormFeald([...formfeald,obj])
    }
     const dispach=useDispatch()
     const invoicesData=useSelector(inv=> inv.data.invoices)
   
     const navigate=useNavigate()
    //  invoicesData.flat()
     console.log( invoicesData)
    const onsubmit=()=>{
        dispach(addInvoice(formfeald))
    }

    
    return(
        <>

        {formfeald.map((form,index)=>{
            return(
                <div key={index}>
                    <input type="text" name="name" id="" value={form.name} onChange={e=> handelChinges(e,index)}/>
                    <input type="text" name="age" id="" value={form.age}  onChange={e=> handelChinges(e,index)}/>
                    <input type="text" name="place" id="" value={form.place} onChange={e=> handelChinges(e,index)}/>
                    
                </div>
            )
        })}
                       <button onClick={()=> addObject()}>Add</button>
                     <button onClick={()=> onsubmit()}>Save</button>
                     <button onClick={()=> navigate('/editinvoice')}>Edit</button>

        {invoicesData.map((im,i)=>{
            return(
                <div key={i}>
                    <p>{im.name}</p>
                </div>
            )
        })}      
                     
        </>
    )
}

export default Addinvoice;