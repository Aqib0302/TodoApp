//actions ---Addtask , delete task , 
//reducers-initialsate----task [title , completed(bool) , date , id]
import { createSlice } from "@reduxjs/toolkit";
const TaskSlice=createSlice({
    name:"Task",
    initialState:{
        tasks:[],
        searchQuery:"",
        filter:"all"
    },
reducers:{
    AddTasks:(currentstate,action)=>{
        currentstate.tasks.push(
            {
                id:crypto.randomUUID(),
                content:action.payload.content,
                title:action.payload.title,
                isCompleted:false,
                Time:new Date().toISOString().split("T")[0]
                
            }
        )
    },
        removeTasks:(currentstate,action)=>{
       
         const newTask = currentstate.tasks.filter((task)=>{
              return task.id!==action.payload;
         }
         )
         currentstate.tasks=newTask;
         },
    
       setsearchQuery: (currentstate,action)=>{
        currentstate.searchQuery=action.payload;
       }
       
      
       
    }}
     
);
 export const {
    AddTasks,
    removeTasks,
    setsearchQuery}=TaskSlice.actions;

export default TaskSlice.reducer;

    

    
