import { configureStore } from "@reduxjs/toolkit";
import loadersReducer from "./loaderSlice";
import usersReducer from "./usersSlice"; // Assuming you have a userSlice.js for user-related state management


const store= configureStore({
    reducer: {
        loaders: loadersReducer,    
        users: usersReducer,
    },
});
export default store;