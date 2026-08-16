import {configureStore} from "@reduxjs/toolkit";
import AuthReducer from "../Slice/AuthSlice";
import TaskReducer from"../Slice/TaskSlice";
const store =configureStore({
    reducer:{
    Auth:AuthReducer,
    Task:TaskReducer,
    }
});
export default store;
