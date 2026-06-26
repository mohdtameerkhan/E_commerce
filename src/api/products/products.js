import { api } from "../axios"

export const getProductsApi = async()=>
{
 
    const data = await api.get('/featuredProducts')
    return data;
}