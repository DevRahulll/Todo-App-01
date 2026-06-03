import React, { useState } from 'react'
import { useThemeStore } from '../store/useThemeStore';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { api } from '../lib/axios';

const Signin = () => {
  const[formData,setFormData]=useState({
    email:"",
    password:""
  })
  const[loading,setLoading]=useState(false);
  const {theme}=useThemeStore();
  const navigate=useNavigate();

  const handleChange=(e)=>{
    const {name,value}=e.target;

    setFormData((prev)=>({
      ...prev,
      [name]:value
    }))
  }
console.log("data : ",formData)

  const handleSubmit=async(e)=>{
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/auth/login", formData);
      toast.success("Login sucessful");

      setTimeout(() => {
        navigate("/dashboard")
      }, 3000);
    } catch (error) {
      console.log("ERR : ",error.message)
      toast.error(error.message || "Login failed")
    }finally{
      setLoading(false);
      console.log("DaTA  : ", formData)
    }
  }
  

  return (
    <div className="flex justify-center items-center ">
      <div className={`min-h-96 p-6 rounded-md ${theme==="dark"?"bg-slate-400":"bg-[#2b2a2a]"}`}>
        <div className="text-center mb-4">
          <h3 className={`text-2xl font-semibold ${theme==="dark"?"text-black":"text-white"}`}>
            Welcome Back
            </h3>
        <p className="text-gray-400 mt-2 text-xs ">
          Sign in to your account
        </p>
        </div>

        <div className="mb-5">
          <label className={`block mb-2 text-sm font-medium ${theme==="dark"?"text-black":"text-gray-300"}`}>
            Email Address
            </label>
          <input type="text"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email address"
          className="w-full px-4 py-3 bg-[#3b3b3b] text-white rounded-lg border border-transparent outline-none transition-all duration-200 focus:ring-2 focus:ring-orange-500 foucus:border-orange-500"
          required
          />
        </div>

        <div className="mb-5">
          <label className={`block mb-2 text-sm font-medium ${theme==="dark"?"text-black":"text-gray-300"}`}>
            Password
            </label>
          <input type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Create a strong password"
          className="w-full px-4 py-3 bg-[#3b3b3b] text-white rounded-lg border border-transparent outline-none transition-all duration-200 focus:ring-2 focus:ring-orange-500 foucus:border-orange-500"
          required
          />
        </div>

         <button
         disabled={loading}
         onClick={handleSubmit}
        className={`w-full py-3 rounded-lg font-semibold bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 transition-all duration-300 shadow-lg hover:shadow-orange-500/30 text-slate-300`}
        >
          {loading?"Login...":"Login"}
        </button>

        <p className={`text-center text-sm mt-6 ${theme==="dark"?"text-black":"text-gray-400"}`}>
          Create an account?{" "}
          <span className="text-orange-400 hover:text-orange-300 cursor-pointer font-medium">
            <Link to={"/signup"}>Register</Link>
          </span>
        </p>

      </div>
    </div>
  )
}

export default Signin;