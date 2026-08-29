import { ReactNode } from "react";

export interface Authcontexttype{
    loading:boolean,
    token: string | null,
    user: null | userresp,
    login :  (data: loginResponse) => void;
    logout: () => Promise<void>


}


export interface userresp {
    name:string,
    email:string
}

export interface loginResponse {
    user : userresp,
    accessToken : string,
    refreshToken : string,
}

export interface meResponse{
    success : boolean
    data : {
        user : userresp
    }
}


export interface AuthProviderProps {
  children: ReactNode;
}