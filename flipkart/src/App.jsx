import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Heder from "./Heder";
import Footer from "./Footer";
import Home from "./Home";
import Prodects from "./Prodects";
import Prodect from "./Prodect";
import Error from "./Error";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  return (
  <BrowserRouter>
    <Heder/>
    
      <Routes>

        <Route path='/' element={<Home/>} />
        <Route path='/prodects' element={<Prodects/>}/>
        <Route path='/prodect' element={<Prodect/>}/>
        <Route path="*" element={<Error/>} />
      </Routes>
    <Footer/>
    

   
  </BrowserRouter>

  )
}

export default App;
