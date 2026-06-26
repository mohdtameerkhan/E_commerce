import { useEffect, useState } from "react";
import { getProductsApi } from "../../api/products/products";

export const Products = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getProductsApi();
      setProducts(data.data.products);
    };

    fetchData();
  }, []);

  return (
   <div className="py-6 flex justify-center">
  <div className="w-[80%]">
    <ul className="flex gap-3 ">
      {products?.map((item) => (
        <li
          key={item.id}
          className="min-w-32 h-14 border rounded-lg shadow-sm flex items-center gap-2 px-2 shrink-0 hover:shadow-md transition cursor-pointer"
        >
          <img
            src={item.image}
            alt={item.name}
            className="w-7 h-7 object-contain"
          />

          <span className="text-sm font-medium truncate">
            {item.name}
          </span>
        </li>
      ))}
    </ul>
  </div>
</div>
  );
};