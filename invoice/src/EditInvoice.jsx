import { useState } from 'react'
import{useSelector}from'react-redux'

function Editinvoice(){
    const invoicesData=useSelector(inv=> inv.data.invoices)
    const arr=[...invoicesData]
    console.log(arr)
    const [updatedData,setUpdatedData]=useState(JSON.parse(JSON.stringify(invoicesData)))
 
     
   console.log(updatedData)
   
    const handelEdit=(e,index)=>{
      console.log(updatedData)
      const {name,value}=e.target
      const updateditem=[...updatedData]
      updateditem[index][name]=value
      console.log(index)
      setUpdatedData(updateditem)
    
    }
    console.log(updatedData)
    return(
        <>
        {updatedData.map((items,index)=>{
            return(
                <>
                <div>
                    <input type="text" name="id" id=""  Value={items.id} onChange={(e)=>handelEdit(e,index) } />
                    <input type="text" name='name' Value={items.name} onChange={(e)=>handelEdit(e,index) } />
                    <input type="text" name="age" id="" Value={items.age} onChange={(e)=>handelEdit(e,index) }  />
                    <input type="text"  name='place' Value={items.place}  onChange={(e)=>handelEdit(e,index) } />
                    
                </div>
             
                </>
            )
        })}
           <button >save</button>
        </>
    )
}
export default Editinvoice;