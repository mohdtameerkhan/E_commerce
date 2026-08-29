import { api } from "../axios";
import { fridaySaleResponse } from "../../types/fridaytype";

export const getFridayapi = async (): Promise<fridaySaleResponse> => {
  const response = await api.get<fridaySaleResponse>("/fridaySale");

  return response.data;
};