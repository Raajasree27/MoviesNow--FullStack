import React, { useEffect } from 'react';
import { Form, message,Input } from 'antd';
import Buttons from '../../components/Button';
import {Link} from 'react-router-dom'
import { registerUser } from "../../apicalls/users";
import { useNavigate } from "react-router-dom";
import { useDispatch } from 'react-redux';
import { HideLoading, ShowLoading } from "../../redux/loaderSlice";

function Register() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const onFinish=async(values)=>{
        // console.log("Success:",values);
        try{  
            dispatch(ShowLoading());
            const response=await registerUser(values)
            dispatch(HideLoading());
            if(response.success){
                message.success(response.message)
                navigate("/login");
            }
            else{

                message.error(response.message)
            }
        }catch(error){
            dispatch(HideLoading());
            message.error(error.message)
        }
    }

    useEffect(() => {
        if (localStorage.getItem("token")) {
            navigate("/");
        }
    }, [])
    return(
        <div className="flex justify-center items-center h-screen bg-primary ">
            {/* <h1>Register</h1> */}
            {/* <Button type="primary">Primary Button</Button> */}
            <div className="card p-3 w-500">
                <h1 className="text-xl mb-1">Movies Now - REGISTER</h1> <hr/>
                <Form layout="vertical" className="mt-1" onFinish={onFinish}>
                    <Form.Item label="Name" name="name" rules={[{required:true, message:"Please enter your Name "}]}><Input/></Form.Item>
                    <Form.Item label="Email" name="email" rules={[{required:true, message:"Please enter your Email "}]}><Input type="email"/></Form.Item>
                    <Form.Item label="password" name="password" rules={[{required:true, message:"Please enter the password "}]}><Input.Password/></Form.Item>

                   <div className="flex flex-col mt-2 gap-1">
                    <Buttons fullWidth title="REGISTER"/>
                    <Link to ="/login" className="text-primary">Already have an account? Login</Link>
                    </div>
                </Form>
            </div>
        </div>
    )}

export default Register;