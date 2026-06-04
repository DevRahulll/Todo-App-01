import { toast } from "react-hot-toast";
import { useThemeStore } from "../store/useThemeStore"
import { useEffect } from "react";

const HomeLayout = ({children}) => {
  const{theme,toggleTheme}=useThemeStore();

  useEffect(()=>{
    toast.success(theme==="dark"?"light":"dark")
  },[theme])

  return (
    
    <div className={`min-h-screen p-6 relative transition-colors duration-300 ${
    theme==="dark"?
    "bg-slate-200"
    :"bg-gradient-to-r from-slate-800 to-slate-900 text-black"
    }`}>
        <header className="flex items-center justify-end mb-8 relative">
          <h1 className="text-4xl font-semibold absolute left-1/2 -translate-x-1/2 bg-gradient-to-r from-orange-400 via-orange-500 to-amber-500 bg-clip-text text-transparent">
          Todo app
          </h1>
          <button
          onClick={toggleTheme}
          className={` px-4 py-2 rounded-lg border hover:scale-105 transition ${theme==="dark"?"bg-slate-800 border-white text-white":"bg-white border-black text-black"}`}
        >
          {theme === "dark" ? "🌙 Dark" : "🌞 Light"}
        </button>
        </header>
        {children}
        <footer className="absolute bottom-4 left-1/2 -translate-x-1/2">
          <p className="text-sm">Made with 💖 by Dev</p>
          </footer>
    </div>
  )
}

export default HomeLayout