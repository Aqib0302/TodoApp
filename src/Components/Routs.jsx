import React from 'react'
import { BrowserRouter, Routes, Route} from "react-router-dom"

import Form from "../Components/Form"
import Home from './Home'
const Routs = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/Login" element={<Form />} />
        <Route path="/" element={<Home/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default Routs