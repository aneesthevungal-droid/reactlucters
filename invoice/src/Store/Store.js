import {configureStore}from '@reduxjs/toolkit'
import InvoceReduser from './Sise/InvoiceData'
export const store=configureStore({
    reducer:{
        data:InvoceReduser
    }
})