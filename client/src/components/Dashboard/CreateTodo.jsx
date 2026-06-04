import React, { useState } from 'react'
import { useThemeStore } from '../../store/useThemeStore';
import { useTodoStore } from '../../store/useTodoStore';

const CreateTodo = () => {
    const[formData,setFormData]=useState({
      title:"",
      description:""
    })
    const{theme}=useThemeStore();
    const{loading,createTodo}=useTodoStore();

    const handleChange=(e)=>{
      const{name,value}=e.target;

      setFormData((prev)=>({
        ...prev,
        [name]:value
      }))
    }

    const handleCreateTodo=async(e)=>{
      e.preventDefault();
      try {
        await createTodo(formData);
      } catch (error) {
        console.log("Error in creating todo ", error.message);
      }
    }

    if(loading) return <h2 className={`flex items-center justify-center text-6xl ${theme==="dark"?"text-gray-200":"text-orange-500"}`}>HOLD ON! <span className="text-green">Creating...</span></h2>

  return (
    <div className={`w-full max-w-2xl mx-auto`}>
        <div className={`flex items-center gap-3 p-2 rounded-xl shadow-md ${theme==="dark"?"bg-zinc-800 border border-zinc-700":"bg-white border border-gray-300"}`}>
            <input 
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Create Todo..."
            className={`flex-1 px-4 py-3 rounded-lg outline-none text-sm ${theme==="dark"?"bg-zinc-700 text-white placeholder:text-zinc-200":"bg-gray-300 text-gray-800 placeholder:text-gray-500"}`}
            />
            <button
            disabled={loading}
            onClick={handleCreateTodo}
            className={`px-6 py-3 rounded-lg font-medium bg-orange-500 hover:bg-orange-600 transition-colors text-white`}
            >
              {loading?"Adding...":"Add"}
            </button>
        </div>
    </div>
  )
}

export default CreateTodo;