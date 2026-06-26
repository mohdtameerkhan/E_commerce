import { http, HttpResponse } from "msw";
import { products } from "./product";


export const productHandler = [
  http.get("/api/categories/:slug/:section", ({ params }) => {
    const { slug, section } = params;

    const filteredProducts = products.filter(
      (product) =>
        product.category === slug &&
        product.section === section
    );

    return HttpResponse.json(filteredProducts);
  }),
];