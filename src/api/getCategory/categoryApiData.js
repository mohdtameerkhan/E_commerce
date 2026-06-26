    import { api } from "../axios";


    export const categoryApiData = async (slug)=>
    {
    let data = await api.get(`/categories/${slug}`)
    // console.log(data)
    return data;
    

    }


   