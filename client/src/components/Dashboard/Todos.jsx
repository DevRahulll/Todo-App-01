import React from 'react'
import {Trash2} from "lucide-react"
import { useThemeStore } from '../../store/useThemeStore';
import { useTodoStore } from '../../store/useTodoStore';

const Todos = ({id,title,description,completed}) => {
    const {theme}=useThemeStore();
    const { isCompletedTodo,deleteTodo } = useTodoStore();

    const handleToggle=async()=>{
        try {
            await isCompletedTodo(id,{
                completed:!completed,
            })
        } catch (error) {
            console.log(error);
        }
    }

    const handleDelete=async()=>{
        try {
            await deleteTodo(id);
        } catch (error) {
            console.log(error);
        }
    }

  return (
    <div className="w-ful max-w-2xl mx-auto mt-4">
        <div className={`flex items-center justify-between gap-4 p-4 rounded-xl shadow-md transition-all duration-300 hover:scale-[1.02] ${theme==="dark"?"bg-zinc-800 border border-zinc-700":"bg-white border border-gray-200"}`}>

            <div className="flex items-start gap-4 flex-1">
                <input type="checkbox" 
                checked={completed}
                onChange={handleToggle}
                className="mt-1 w-5 h-5 accent-orange-500 cursor-pointer"
                />

                <div>
                    <h3 className={`font-semibold text-lg ${completed?"line-through opacity-60":""} ${theme==="dark"?"text-white":"text-gray-800"}`}>
                        {title}
                    </h3>

                    <p className={`text-sm mt-1 ${completed ? "line-through opacity-50": ""} ${theme === "dark"? "text-zinc-400":"text-gray-600"}`}>
                        {description}
                    </p>
                </div>
            </div>

            <button 
            onClick={handleDelete}
            className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-500 transition-colors"
            >
                <Trash2 size={20}/>
            </button>
        </div>
    </div>
  )
}

export default Todos