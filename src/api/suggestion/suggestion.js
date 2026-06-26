import { api } from "../axios"

export const getSuggestionapi = async()=>
{

    const data = await api.get("/suggestion")
    return data;
}