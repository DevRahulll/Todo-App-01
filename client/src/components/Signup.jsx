import React, { useState } from 'react'
import { useThemeStore } from '../store/useThemeStore';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../lib/axios';
import { toast } from 'react-hot-toast';

const Signup = () => {
  const[formData,setFormData]=useState({
    name:"",
    email:"",
    password:"",
  })
  const[loading,setLoading]=useState(false);
  const {theme}=useThemeStore();
  const navigate=useNavigate();

  const handleChange=(e)=>{
    const {name,value}=e.target;

    setFormData((prev)=>({
      ...prev,
      [name]:value,
    }));

    
  }

  const handleRegister=async(e)=>{
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/auth/register",formData);

      toast.success("Register successful");

      setTimeout(()=>{
        navigate("/signin")
      },1500)
    } catch (error) {
      console.log(error.message);
      toast.error(error.message ||"Register Failed");
    }finally{
      setLoading(false);
      // console.log("Data: ",formData)
    }
  }

  return (
    <div className="flex justify-center items-center ">
      <div className={`min-h-96 p-6 rounded-md ${theme==="dark"?"bg-slate-400":"bg-[#2b2a2a]"}`}>
        <div className="text-center mb-4">
          <h3 className={`text-2xl font-semibold ${theme==="dark"?"text-black":"text-white"}`}>Create Account</h3>
        <p className="text-gray-400 mt-2 text-xs ">Join us today and get started</p>
        </div>

        <div className="mb-5">
          <label className={`block mb-2 text-sm font-medium ${theme==="dark"?"text-black":"text-gray-300"}`}>Full Name</label>
          <input 
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your full name"
          className="w-full px-4 py-3 bg-[#3b3b3b] rounded-lg border border-transparent outline-none transition-all duration-200 focus:ring-2 focus:ring-orange-500 foucus:border-orange-500"
          required
          />
        </div>

        <div className="mb-5">
          <label className={`block mb-2 text-sm font-medium ${theme==="dark"?"text-black":"text-gray-300"}`}>Email</label>
          <input 
          type="text"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email address"
          className="w-full px-4 py-3 bg-[#3b3b3b] rounded-lg border border-transparent outline-none transition-all duration-200 focus:ring-2 focus:ring-orange-500 foucus:border-orange-500"
          required
          />
        </div>

        <div className="mb-5">
          <label className={`block mb-2 text-sm font-medium ${theme==="dark"?"text-black":"text-gray-300"}`}>Password</label>
          <input 
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Create a strong password"
          className="w-full px-4 py-3 bg-[#3b3b3b] rounded-lg border border-transparent outline-none transition-all duration-200 focus:ring-2 focus:ring-orange-500 foucus:border-orange-500"
          required
          />
        </div>

         <button
         onClick={handleRegister}
        className={`w-full py-3 rounded-lg font-semibold bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 transition-all duration-300 shadow-lg hover:shadow-orange-500/30 text-slate-300`}
        disabled={loading}
        >
          {loading?"Creating...":"Create Account"}
          </button>

        <p className={`text-center text-sm mt-6 ${theme==="dark"?"text-black":"text-gray-400"}`}>
          Already have an account?{" "}
          <span className="text-orange-400 hover:text-orange-300 cursor-pointer font-medium">
            <Link to={"/signin"}>Login</Link>
          </span>
        </p>

      </div>
    </div>
  )
}

export default Signup;