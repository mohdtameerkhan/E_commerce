
import { authBase } from "../api/axios"

export const loginUser = async (e) =>
{
    return await authBase.post("/login", e)
}