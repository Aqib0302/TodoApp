import {useState} from 'react'
import Routs from './Routs'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux';
import { Login } from '../Slice/AuthSlice';
const Form = () => {
    const [username, setusername] = useState('');
    const [password, setpassword] = useState('');
    const navigate =useNavigate();
    const dispatch=useDispatch();
     const handleSubmit =async(e)=>{
         e.preventDefault();
       await new Promise((resolve, reject) => {
    
         setTimeout(()=>{
         
          dispatch(Login({
            username:username,
            password:password 
       }));
        console.log(`your form is submitted Mr/Mrs ${username} and  your password is ${password}`);
         resolve();
       },2000);

      
    })
           navigate("/");
          console.log("you are now on main page ");
        };
  return (
    <div className=' bg-black/50 min-h-screen flex justify-center items-center'>
    <div className='bg-white/50 w-[50vw] y-[50vh]  rounded-md  shadow-2xl shadow-black/50   p-2 '>
        <form id='form' className='flex flex-col gap-4  items-center justify-center text-black/50 font-roboto font-bold ' action="Submit" onSubmit={handleSubmit}>LoginForm
            <input id='username' value={username} onChange={(e)=>setusername(e.target.value)} className='h-10 w-50 shadow-2xl rounded-md text-white/80 text-center  bg-purple-600 hover:bg-purple-800' type="text" placeholder=' enter your username'/>

            <input id='password' value={password} onChange={(e)=>setpassword(e.target.value)} className='h-10 w-50 shadow-2xl rounded-md text-white/80 text-center bg-purple-600 hover:bg-purple-800 ' type="password" placeholder='enter your password'/>

            <button type='submit'className='bg-purple-600  h-10 w-20 rounded-md  text-white/70 text-center hover:bg-purple-800'>Submit</button>
        </form>
    </div>
    </div>
  )
}

export default Form