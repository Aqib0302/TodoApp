import React from 'react'
import Profile from './Profile'
import Logins from './Logins'
import Searchbar from './Searchbar'
import AddTask from './AddTask'
const Navbar = ({setshowform}) => {
  return (
    <div className='bg-orange-600 flex flex-row items-center gap-8  w-1/2 h-20 px-4 py-2 '>
      <Profile/>
      <Logins/>
      <Searchbar/>
      <AddTask setshowform={setshowform}/>
    </div>
  )
}

export default Navbar