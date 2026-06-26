import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductList } from "../../api/products/productList";

export const ProductList = () => {
  const { slug, section } = useParams();

  const [productList, setProductList] = useState([]);

  useEffect(() => {
    const getList = async () => {
      const res = await getProductList(slug, section);

      setProductList(res?.data || []);
      console.log(res?.data)
    };

    getList();
  }, [slug, section]);



  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6">
      <h1 className="text-2xl font-bold capitalize mb-6">
        {section}
      </h1>
       
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {productList.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-sm hover:shadow-md transition overflow-hidden"
          >
            {/* Product Image */}
            <div className="h-56 bg-gray-100">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Product Info */}
            <div className="p-4">
              <p className="text-sm text-gray-500">
                {product.brand}
              </p>

              <h3 className="font-medium text-gray-800 mt-1">
                {product.name}
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                {product.description}
              </p>

              {/* Rating */}
              <div className="mt-2">
                <span className="bg-green-600 text-white text-xs px-2 py-1 rounded">
                  ★ {product.rating}
                </span>
              </div>

              {/* Price */}
              <div className="mt-3 flex items-center gap-2">
                <span className="font-bold text-lg">
                  ${product.price}
                </span>

                <span className="text-gray-400 line-through text-sm">
                  ${product.oldPrice}
                </span>
              </div>

              {/* Stock */}
              <p className="text-xs text-gray-500 mt-2">
                {product.stock} left in stock
              </p>

              {/* Actions */}
              <div className="mt-4 flex gap-2">
                <button className="flex-1 bg-black text-white py-2 rounded-lg text-sm">
                  Add to Cart
                </button>

                <button className="px-3 border rounded-lg">
                  ❤️
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};