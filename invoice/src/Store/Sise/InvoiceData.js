import{createSlice}from'@reduxjs/toolkit'

const invoiceSlise=createSlice({
    name:"invoice",
    initialState:{
        invoices:[],
       
        
    },
    reducers:{
        addInvoice:(state,action)=>{
           
        //    state.invoices.push([...state.invoices,action.payload.flat()])
        state.invoices.push(...action.payload)
          
        },
        editInvoice:(state,action)=>{

        },
        deleteInvoice:(state,action)=>{

        }
    }
    
})

 export const {addInvoice,editInvoice,deleteInvoice}=invoiceSlise.actions
export default invoiceSlise.reducer