import{configureStore} from '@reduxjs/toolkit'
import todoReduser from './futerers/todoSlice.js'

export const store=configureStore({
    reducer:{
        todo:todoReduser
    }
})