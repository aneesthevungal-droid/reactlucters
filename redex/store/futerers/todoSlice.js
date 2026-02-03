import{createSlice } from '@reduxjs/toolkit'

const todoSlice=createSlice({
    name:"todo",
    initialState:{
        todos:[
            {id:1,
             text:"i wanna combleat redux"
            }
        ]
    },
    reducers:{
        addTodo:(state,action)=>{

                const newTodo={
                id:Date.now(),
                text:action.payload
            }
            state.todos.push(newTodo)
    },
    editTdo:(state,action)=>{

    },
    deletTodo:(state,action)=>{

    }
    
    }
})

export const {addTodo,editTdo,deletTodo}=todoSlice.actions

export default todoSlice.reducer;