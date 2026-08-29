import { api } from "../axios";
import {heroResponse} from '../../types/hero'




export const getHeroApi = async ():Promise<heroResponse>=>{
    const response = await api.get<heroResponse>("/hero")
    //console.log(response);
    return response.data
}

