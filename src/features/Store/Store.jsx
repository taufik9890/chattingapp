import {  configureStore, combineReducers } from "@reduxjs/toolkit";
import authSlice from "../Slice/LoginSlice";
import activeSingleSlice from "../Slice/ActiveSingleSlice"


const store = configureStore({
    reducer:{
    login: authSlice,
    active: activeSingleSlice,
    }
})

export default store;
