import { message } from 'antd';
import React, { useEffect } from 'react'
import { useState } from 'react';
import { GetCurrentUser } from '../apicalls/users';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setUser } from '../redux/usersSlice'; // Assuming you have a setUser action in your userSlice
import { useSelector } from 'react-redux';
import { ShowLoading, HideLoading } from '../redux/loaderSlice';

function ProtectedRoute({ children }) {
  const { user } = useSelector((state) => state.users);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const getCurrentUser = async () => {
    try {
      dispatch(ShowLoading());
      const response = await GetCurrentUser();
      dispatch(HideLoading());
      if (response.success) {
        dispatch(setUser(response.data)); // Assuming you have a setUser action in your userSlice
      }
      else {
        dispatch(setUser(null));
        message.error(response.message);
      }
    } catch (error) {
      dispatch(HideLoading());
      dispatch(setUser(null));
      message.error("Something went wrong while fetching user data");
    }
  }
  useEffect(() => {
    if (localStorage.getItem("token")) {
      getCurrentUser();
    } else {
      navigate("/login");
    }
  }, [])


  return (
    user && (
      <div className='layout p-1'>
       <div style={{display: 'flex', justifyContent: 'space-between', width: '100%'}} className='header bg-primary p-2'>
          <div>
            <h1 className='text-2xl text-white cursor-pointer' onClick={()=>navigate('/')} >MoviesNow</h1></div>

          <div className='bg-white p-1 flex gap-1'>
            <i className="ri-shield-user-line text-primary"></i>
            <h1 className='text-sm underline' onClick={()=>{
              if(user.isAdmin){
                navigate("/admin");
              }else{
                navigate("/profile");
              }
            }}>{user.name}</h1>
            <i className="ri-logout-box-r-line  ml-2" onClick={() => {
              localStorage.removeItem("token");
              dispatch(setUser(null));
              navigate("/login");
              message.success("Logged out successfully");
            }}></i>
          </div>
        </div>

       <div className='content mt-1 p-1'>{children}</div>
       </div>
    )
  )
}

export default ProtectedRoute


