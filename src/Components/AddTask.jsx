import React, { useState } from 'react'
const AddTask = ({setshowform}) => {
    const handleshowForm=()=>{
        setshowform(true);
        console.log("task form is been created  ");
        
    }
  return (
     <i className="bi bi-patch-plus text-4xl text-white/50 hover:text-black/50 cursor-pointer " onClick={handleshowForm}>
     </i>
  )
}

export default AddTask