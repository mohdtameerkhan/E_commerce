import { createContext, useEffect, useState, type ReactNode } from "react";
import { authBase } from "../api/axios";
import { Authcontexttype, AuthProviderProps, loginResponse, meResponse, userresp } from "../types/authcontexttype";
import axios from "axios";


export const AuthContext = createContext<Authcontexttype | undefined>(undefined);

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<userresp | null>(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [loading, setLoading] = useState(true);


  // ---------------- Login ----------------

  const login = (data : loginResponse) :void => {

    setUser(data.user);
    setToken(data.accessToken);
    // Store access token
    localStorage.setItem("token", data.accessToken);
    // Store refresh token
    localStorage.setItem("refreshToken", data.refreshToken);

  };





  // ---------------- Logout ----------------

  const logout = async () => {

    try {
      const refreshToken =
        localStorage.getItem("refreshToken");

      await authBase.post("/logout", {
        refreshToken
      });


    } catch(error) {


       if (axios.isAxiosError(error)) {
    console.log(error.response?.data);
  }



    } finally {

      localStorage.removeItem("token");
      localStorage.removeItem("refreshToken");

      setToken(null);
      setUser(null);
    }


  };






  // ---------------- Fetch Logged User ----------------


  useEffect(() => {


    const fetchUser = async () :Promise<void> => {


      if(!token){

        setLoading(false);
        return;
      }
      try {
  const res = await authBase.get<meResponse>("/me");

        setUser(
          res.data.data.user
        );



      } 
      catch(error) {


         if (axios.isAxiosError(error)) {
    console.log(error.response?.data);
  }



        localStorage.removeItem("token");
        localStorage.removeItem("refreshToken");
        setToken(null);

        setUser(null);
      }
      finally {
         setLoading(false);
      }
    };
    fetchUser();
  },[token]);


  return (

    <AuthContext.Provider

      value={{
        user,
        token,
        loading,
        login,
        logout
      }}

    >

      {children}

    </AuthContext.Provider>

  );

};