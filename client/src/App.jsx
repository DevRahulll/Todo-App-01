import React from 'react'
import HomeLayout from './Layouts/HomeLayout.jsx';
import { Route, Routes } from 'react-router-dom';
import Home from './components/Home.jsx';
import Signup from './components/Signup.jsx';
import Signin from './components/Signin.jsx';
import { Toaster } from 'react-hot-toast';
import Dashboard from './components/Dashboard/Dashboard.jsx';

const App = () => {
  return (
    <>
    <Toaster 
      position="top-right"
      toastOptions={{duration:3000}}
    />
    <HomeLayout>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/signup" element={<Signup/>}/>
        <Route path="/signin" element={<Signin/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
      </Routes>
    </HomeLayout>
    </>
  )
}

export default App;