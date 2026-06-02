import React, { useState } from 'react'
import { useThemeStore } from "../store/useThemeStore"

const HomeLayout = ({children}) => {
  const{theme,toggleTheme}=useThemeStore();

  console.log(theme)

  return (
    <div className={`min-h-screen p-6 relative transition-colors duration-300 ${
    theme==="dark"?
    "bg-gradient-to-r from-slate-900 to-slate-700 text-white"
    :"bg-gradient-to-r from-slate-300 to-slate-400 text-black"
    }`}>
        <header className="text-center flex justify-between items-center mb-8">
          <h1 className="text-4xl font-semibold">Todo app</h1>
          <button
          onClick={toggleTheme}
          className="px-4 py-2 rounded-lg border hover:scale-105 transition"
        >
          {theme === "dark" ? "🌞 Light" : "🌙 Dark"}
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