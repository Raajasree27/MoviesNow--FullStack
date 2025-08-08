const { axiosInstance } = require(".")

//Register a new user
export const registerUser = async (payload)=>{
    try{
        // const response =await axiosInstance.post("/api/users/register",payload);
        const response = await axiosInstance.post("/api/users/register", payload);
        return response.data;
    }catch(error){
        return error.response;
    }

}

//Login a user
export const LoginUser = async (payload)=>{
    try{
        const response =await axiosInstance.post("/api/users/login",payload);
        return response.data;
    }catch(error){
        return error.response;
    }

}

//Get current user
export const GetCurrentUser = async () => {
    try {
        const response = await axiosInstance.get("/api/users/get-current-user");
        return response.data;
    } catch (error) {
        return error;
    }
}   


// import { axiosInstance } from ".";  // make sure path is correct

// // Register a new user
// export const registerUser = async (payload) => {
//   try {
//     const response = await axiosInstance.post("/api/users/register", payload);
//     return response.data;
//   } catch (error) {
//     return error.response;
//   }
// }

// // Login a user
// export const LoginUser = async (payload) => {
//   try {
//     const response = await axiosInstance.post("/api/users/login", payload);
//     return response.data; // should contain { success, message, data? }
//   } catch (error) {
//     if (error.response && error.response.data) {
//       return error.response.data; // Return API error in the expected format
//     } else {
//       return { success: false, message: error.message || "Something went wrong" };
//     }
//   }
// };



// // Get current user info
// export const GetCurrentUser = async () => {
//   try {
//     const response = await axiosInstance.get("/api/users/get-current-user");
//     return response.data;
//   } catch (error) {
//     return error;
//   }
// }
