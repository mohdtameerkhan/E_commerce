import { api } from "./axios";

export const getMainNav = async () => {
  const  data  = await api.get("/main-nav");
  //console.log(data)
  return data;
};



