import React from 'react'
import HomeLayout from './Layouts/HomeLayout.jsx';
import { Route, Routes } from 'react-router-dom';
import Home from './components/Home.jsx';
import Signup from './components/Signup.jsx';
import Signin from './components/Signin.jsx';

const App = () => {
  return (
    <HomeLayout>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/signup" element={<Signup/>}/>
        <Route path="/signin" element={<Signin/>}/>
      </Routes>
    </HomeLayout>
  )
}

export default App;