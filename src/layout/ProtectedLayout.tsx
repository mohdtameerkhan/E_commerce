
import { useContext } from "react"
import {  Navigate, Outlet, useLocation,   } from "react-router-dom"
import { AuthContext } from "../context/AuthContext"
import { useAuth } from "../hooks/useAuth"


export const ProtectedLayout = ()=>{

     const{token} = useAuth()
     const location = useLocation()
   

     if(!token)
     { 
         return ( 
        <Navigate to='/loginPage' state={{from: location.pathname}} replace />
        
                )
              
     }
    
    return  <Outlet/>
    
}