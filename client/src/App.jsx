import React, { useEffect } from 'react'
import HomeLayout from './Layouts/HomeLayout.jsx';
import { Route, Routes } from 'react-router-dom';
import Home from './components/Home.jsx';
import Signup from './components/Signup.jsx';
import Signin from './components/Signin.jsx';
import { Toaster } from 'react-hot-toast';
import Dashboard from './components/Dashboard/Dashboard.jsx';
import { useAuthStore } from './store/useAuthStore.js';
import ProtectedRoute from "./routes/ProtectedRoutes.jsx"

const App = () => {
const{checkAuth}=useAuthStore();

  useEffect(()=>{
    checkAuth();
  },[])
  return (
    <>
    <Toaster 
      position="bottom-left"
      toastOptions={{duration:3000}}
    />
    <HomeLayout>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/signup" element={<Signup/>}/>
        <Route path="/signin" element={<Signin/>}/>

        {/* Protected routes */}
        <Route  element={<ProtectedRoute/>}>
        <Route path="/dashboard" element={<Dashboard/>}/>
        </Route>
        {/* <Route path="/dashboard" element={<Dashboard/>}/> */}
      </Routes>
    </HomeLayout>
    </>
  )
}

export default App;