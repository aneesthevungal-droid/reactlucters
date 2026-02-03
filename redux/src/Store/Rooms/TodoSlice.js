import {createSlice}from '@reduxjs/toolkit'


const todoRoom=createSlice({
    name:"room",
    initialState:{
        todos:[
            {id:1,text:"test"},
        ],
        inputValue:""
        

    },
    reducers:{
        addTodo:(state,action)=>{
            // state means variabel from inisial stat (todos array)

            const newTod={
                id:Date.now(),
                text:action.payload
            }
            state.todos.push(newTod)

        },
        editTodo:(state,action)=>{

        },
        deleteTodo:(state,action)=>{
           let arr = state.todos
           arr= arr.filter((todo)=> todo.id !== action.payload)
          state.todos=arr
        },
        setInputValue:(state,action)=>{
            state.inputValue=action.payload
        },
        setTodo:(state,action)=>{
            state.todos=action.payload
        }
    }
})

export const{addTodo,editTodo,deleteTodo,setInputValue,setTodo}=todoRoom.actions;

export default todoRoom.reducer;
