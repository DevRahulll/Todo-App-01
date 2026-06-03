import { create } from "zustand"
import { api } from "../lib/axios.js"
import { toast } from "react-hot-toast";

export const useAuthStore=create((set)=>({
    user:null,
    loading:false,

    login:async(data)=>{
        set((state)=>({loading:state.loading=true}));
        try {
            const response=await api.post("/auth/login",data);
            set({user:response.data.data})
            toast.success("Login sucessful");
            return true;
        } catch (error) {
            console.log("ERR : ", error.message)
            toast.error(error.message||"Login failed");
            set({loading:false})
            return false;
        }
    },

    logout:async()=>{
        try {
            set({loading:true})
            await api.post("/auth/logout");
            set({user:null})
            toast.success("Logout sucessful");
            set({loading:false})
        } catch (error) {
            toast.error(error.message||"Logout failed");
            console.error("ERR : ",error.message);
            set({loading:false})
        }

    },

    checkAuth:async()=>{
        try {
            const response=await api.get("/auth/me");

            set({user:response.data.data})
        } catch (error) {
            set({user:null})
        }
    }


}))