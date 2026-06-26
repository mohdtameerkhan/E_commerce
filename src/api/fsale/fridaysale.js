import { api } from "../axios"

export const getFridayapi = async()=>
{
    const data = await api('/fridaySale')
    return data;
}