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

  http.get("/api/product/:id", ({params})=>{
    const {id} = params;
      //console.log(params)
    const Findproduct = products.find(
      (product) => product.id === Number(id)
    );
    return HttpResponse.json(Findproduct);
    }),

  
];