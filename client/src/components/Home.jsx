import React from 'react'
import { Link } from "react-router-dom"

const Home = () => {
  return (
    <div className="flex justify-center items-center gap-4 mt-10">
        <button className="px-2 py-2 rounded-md bg-emerald-500 text-white hover:border-emerald-500 hover:border-2 hover:bg-transparent"
        >
            <Link to={"/signup"}>Signup</Link>
        </button>
      <button className="px-2 py-2 rounded-md bg-transparent border-2 border-emerald-500 text-white hover:bg-emerald-600">
        <Link to={"/signin"}>SignIn</Link>
        </button>
      </div>
  )
}

export default Home