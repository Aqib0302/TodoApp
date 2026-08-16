import React from 'react'
import {useSelector} from 'react-redux'
import { useDispatch } from 'react-redux';
import { Login,Logout } from '../Slice/AuthSlice';
import { useNavigate } from 'react-router-dom';
import Routs from './Routs';
const Logins = () => {
  const auth = useSelector(currentstate=>currentstate.Auth);
  const dispatch =useDispatch();
  const navigate=useNavigate();
  const HandleLogins=()=>{
    if (auth.isLogedin) {
      dispatch(Logout());
      console.log("you are logout ");
    }
    else{
       navigate("/login");
      
    
    }
  }
  return (
    <div className='bg-black/20 group  rounded-full  px-2 py-2  flex items-center justify-center w-20  h-12  hover:bg-black/30'
    onClick={HandleLogins}>
      <span className=' text-white/50
      transition-transform
      duration-300
      group-hover:-translate-y-1
       hover:text-black 
       cursor-pointer'>

      
     { auth.isLogedin?"Logout":"Login"}
     </span>
    </div>
  )
}

export default Logins