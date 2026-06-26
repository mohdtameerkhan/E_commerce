import { http, HttpResponse } from "msw";
import { categoryData } from "./categoryData";


export const categoryHandler = [
  http.get("/api/categories/:slug", ({ params }) => {
    const { slug } = params;

    return HttpResponse.json(categoryData[slug]);
  }),
];


