import React, { useState } from 'react'
import { setsearchQuery } from '../Slice/TaskSlice'
import { useDispatch } from 'react-redux'
const Searchbar = () => {
     const dispatch =useDispatch();
    
     const handlesearchBox=(e)=>{
         dispatch(setsearchQuery(e.target.value));
    }
    
  return (
    <div className="relative w-52">
  <i className="bi bi-search absolute left-4 top-1/2 -translate-y-1/2 text-white/50 z-10"></i>

  <input
    onChange={handlesearchBox}
    type="text"
    placeholder="Search here..."
    className="
      w-full h-12
      rounded-full
      bg-black/20
      text-white
      pl-11 pr-4
      outline-none
      border-none
      placeholder:text-white/50
      hover:bg-black/30
      focus:bg-black/30
    "
  />
</div>
     
     
  )
}

export default Searchbar