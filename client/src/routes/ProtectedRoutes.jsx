import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';

const ProtectedRoute = ({children}) => {
    const {user}=useAuthStore();
    

    if(!user){
        return <Navigate to={"/signin"} replace/>;
    }

    return children;
}

export default ProtectedRoute;