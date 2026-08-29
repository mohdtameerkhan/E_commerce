import { api } from "../axios"

export const getproDetails = async (id)=>{

    // console.log(id, 'hello')
    const proDetails = await api.get(`/product/${id}`)
  //console.log(id)
    return proDetails;
}
    