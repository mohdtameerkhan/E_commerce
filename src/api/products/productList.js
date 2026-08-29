import { api } from "../axios"

export const getProductList = async (slug, section)=>
{
    const productList =  await api.get(`/categories/${slug}/${section}`);
    // console.log(productList)
    return productList
}