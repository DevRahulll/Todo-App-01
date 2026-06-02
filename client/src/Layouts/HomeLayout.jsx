import React from 'react'

const HomeLayout = ({children}) => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-slate-900 to-slate-700 text-white p-6 relative">
        <header className="text-center">
          <h1 className="text-4xl font-semibold line-clamp-5">Todo app</h1>
        </header>
        {children}
        <footer className="absolute top-100 bottom-0 left-[50%]">
          <p className="text-sm">Made with 💖 by Dev</p>
          </footer>
    </div>
  )
}

export default HomeLayout