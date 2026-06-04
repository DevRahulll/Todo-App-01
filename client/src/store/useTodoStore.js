import {create} from "zustand"
import { api } from "../lib/axios";
import { toast } from "react-hot-toast";

export const useTodoStore=create((set)=>({
    todos:[],
    loading:false,

    fetchTodos:async()=>{
        set({loading:true})
        try {
            const respone=await api.get("/todos/")
            
            set({todos:respone.data.data})
            toast.success(respone?.data?.message||"Fetch sucessful")
            set({loading:false})
        } catch (error) {
            console.error("ERR : ",error.message);
            toast.error(error.message);
            set({loading:false})
        }
    },

    createTodo:async(data)=>{
        set({loading:true})
        try {
            const response=await api.post("/todos/",data)
            set((state)=>({
                todos:[response.data.data,...state.todos]
            }))
            toast.success(response.data.message||"Added todo")
            set({loading:false})
        } catch (error) {
            console.error("ERR : ",error.message);
            toast.error(error.message);
            set({loading:false})
        }
    },

    isCompletedTodo:async(id,data)=>{
        set({loading:true})
        try {
            const response=await api.patch(`/todos/${id}`,data)
            set((state)=>({
                todos:state.todos.map((todo)=>todo._id===id?response.data.data:todo)
            }))
            toast.success(response.data.message||"completed todo")
            set({loading:false})
        } catch (error) {
            console.error("ERR : ",error.message);
            toast.error(error.message);
            set({loading:false})
        }
    },

    deleteTodo:async(id)=>{
        set({loading:true})
        try {
            const response=await api.delete(`/todos/${id}`)
            set((state)=>({
                todos:state.todos.filter((todo)=>todo._id!==id)
            }))
            toast.success(response.data.message||"Deleted")
            set({loading:false})
        } catch (error) {
            console.error("ERR : ",error.message);
            toast.error(error.message);
            set({loading:false})
        }
    },
}))