import { SuggestiontypeResponse } from "../../types/suggestiontype";
import { api } from "../axios"

export const getSuggestionapi = async():Promise<SuggestiontypeResponse>=>
{

    const response = await api.get<SuggestiontypeResponse>("/suggestion")
    console.log(response.data)
    return response.data;
}