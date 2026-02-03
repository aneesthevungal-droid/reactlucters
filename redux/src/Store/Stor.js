import{configureStore}from '@reduxjs/toolkit'
import todReduser from './Rooms/TodoSlice'

export const store=configureStore({
    reducer:{
         todo:todReduser,
    }
})