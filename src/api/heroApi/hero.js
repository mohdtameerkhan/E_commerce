import { api } from "../axios";




export const getHeroApi = async ()=>{
    const data = await api.get("/hero")
    //console.log(data);
    return data
}

