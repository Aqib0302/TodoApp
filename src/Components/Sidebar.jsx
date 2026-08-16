import React, { useState } from 'react'
import AddTask from './AddTask'
import { useDispatch } from 'react-redux';
import { AddTasks } from '../Slice/TaskSlice';
import { useSelector } from 'react-redux';
import { removeTasks } from '../Slice/TaskSlice';
import { setsearchQuery } from '../Slice/TaskSlice';
const Sidebar = ({showform,setshowform}) => {
  const dispatch=useDispatch();

    const [title, settitle] = useState("");
    const [content , setcontent]=useState("");
    const task=useSelector((currentstate)=>currentstate.Task.tasks);
    
    const handleAddTask = () => {
     dispatch(
     AddTasks({
      title,
      content
    })
  );

  settitle("");
  setcontent("");
  setshowform(false);
  console.log(" you inputs are submitted : ");

};
const handleRemovetask=(id)=>{
    dispatch(removeTasks(id))
    console.log("your task has been removed : ");
}
const searchQuery=useSelector((currentstate)=>currentstate.Task.searchQuery)
const filterTask =task.filter((task, id )=>{
  return task.title.toLowerCase().includes(searchQuery.toLowerCase())
})
    
  return (
    <div className='grid grid-cols-2 h-screen'>
    <div className='bg-orange-600 '>
      {filterTask.map((task, id)=>(
        <div key={task.id} className='grid grid-cols-[20%_1fr_10%] gap-2 m-2'>
        <div className='bg-black/30 min-h-[10vh] rounded-md text-white text-center justify-center py-2'>
             {task.title}

        </div>
        <div className='bg-black/30 min-h-[10vh] rounded-md text-white wrap-break-word text-center py-2'>
            {task.content}
        </div>
        <button className='bg-black/30 border-gray-500/50 rounded-md  text-white text-center min-w-fit h-[10vh]' onClick={ ()=>handleRemovetask(task.id)}>
                 Remove
        </button>
        </div>
        
      ))}
    
    </div>
    
    <div className='bg-black '>
           {showform?
           <div className='flex flex-col justify-center gap-8 items-center'>
                 <input value={title} onChange={(e)=>settitle(e.target.value)}
                 id='title' className='  bg-black rounded-3xl border-2 border-gray-600 w-[40vw] h-[10vh] text-center placeholder:text-white/50
                        placeholder:[text-shadow:0_0_2px_rgba(255,255,255,0.8)] text-white/50  inset-shadow-[0_0_25px_rgba(255,255,255,0.25)] font-bold text-xl font-poppins shadow-xl shadow-black/50 outline-none focus:outline-none
                        transition-all duration-300
                        hover:-translate-y-1
                        hover:inset-shadow-[0_0_28px_rgba(255,255,255,0.4)]' placeholder='WHATS YOUR TITLE'/>
                 <textarea value={content} onChange={(e)=>setcontent(e.target.value)}
                 id='content' className='p-4 bg-black rounded-4xl border-2 border-gray-600 w-[40vw] h-[40vh] text-center text-white/50 inset-shadow-[0_0_25px_rgba(255,255,255,0.25)] placeholder:text-white/50
                         placeholder:[text-shadow:0_0_2px_rgba(255,255,255,0.8)] font-bold text-xl font-poppins shadow-xl shadow-black/50 outline-none focus:outline-none
                         transition-all duration-300
                         hover:-translate-y-1
                          hover:inset-shadow-[0_0_28px_rgba(255,255,255,0.4)]' 
                           placeholder='WRITE YOUR CONTENT'/>
                  <button className='bg-black border-2 border-gray-600 rounded-md w-[12vw] min-w-fit px-8 py-3 text-white/50 [text-shadow:0_0_2px_rgba(255,255,255,0.8)]
                  font-bold  inset-shadow-[0_0_25px_rgba(255,255,255,0.25)]
                  transition-all duration-300
                   hover:translate-y-1
                   hover:inset-shadow-[0_0_28px_rgba(255,255,255,0.4)]' onClick={handleAddTask}>SaveTasks</button>
           </div>
        : null}
    </div>
    </div>
    
  )
}

export default Sidebar