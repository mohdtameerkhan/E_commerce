import { api } from "./axios";



export const getNavList = async ()=>
{
   const data = await api.get("/categories")
   
   return data;

}