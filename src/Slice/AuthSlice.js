import  {createSlice} from '@reduxjs/toolkit'
const AuthSlice =createSlice({
    name:"Auth",
    initialState:{
        isLogedin:false,
        user:null
    },
    reducers:{
        Login:(currentstate, action )=>{
         currentstate.user =action.payload
         currentstate.isLogedin=true;
        },
        Logout:(currentstate)=>{
            currentstate.isLogedin=false;
        }
    }

})
export const {Login, Logout}=AuthSlice.actions;
export default AuthSlice.reducer;