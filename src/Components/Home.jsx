
import Navbar from './Navbar'
import Sidebar from './Sidebar'
import { useState } from 'react'
const Home = () => {
    const [showform, setshowform]=useState(false);
  return (
    <div className='bg-black'>
        <Navbar setshowform={setshowform}/>
        <Sidebar showform={showform} setshowform={setshowform}/>
    </div>
  )
}

export default Home