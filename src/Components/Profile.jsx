import React from 'react'
import { useState } from 'react';
import ben10 from "../assets/ben10.jpg"
const Profile = () => {
    const [Src , setSrc]=useState(ben10);
    const profileImage=(e)=>{
        const file=e.target.files[0];
        const url=URL.createObjectURL(file);
        setSrc(url);
        console.log("your profile image is updated ");
    }
  return (
    <div className='relative  bg-black/20 w-16 h-16  hover:bg-black/50 rounded-full overflow-hidden'>
        <label className='text-white w-full h-full text-xs  text-center flex items-center justify-center cursor-pointer' htmlFor="Image" >
        <img className='h-full w-full  object-cover'  src={Src} alt='Profile' />
         <input id='Image' onChange={profileImage}  className='hidden ' type="file" 
          accept='image/*'/>
        </label>
    </div>
  )
}

export default Profile