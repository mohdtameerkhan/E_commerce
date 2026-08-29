import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getproDetails } from "../../api/products/ProductDetails";

import { useDispatch } from "react-redux";
import { addToCart } from "../../features/cart/cartSlice";

export const ProductDetailsPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState([]);

  const dispatch = useDispatch();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getproDetails(id);
        setProduct(res?.data);
      } catch (err) {
        console.log(err);
      }
    };

     fetchData();
  }, [id]);

 
  return (

    <>
   
    <div className="max-w-6xl mx-auto p-6 grid md:grid-cols-2 gap-10">

      {/* LEFT - IMAGE + BADGES */}
      <div className="space-y-4">

        <div className="bg-gray-100 rounded-xl overflow-hidden">
          <img
            src={product?.images?.[0]}
            alt={product.name}
            className="w-full h-112 object-cover"
          />
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {product.tags?.map((tag, i) => (
            <span
              key={i}
              className="text-xs bg-gray-200 px-3 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* RIGHT - DETAILS */}
      <div>

        {/* Brand + Title */}
        <p className="text-sm text-gray-500 uppercase">{product.brand}</p>

        <h1 className="text-3xl font-bold text-gray-900">
          {product.name}
        </h1>

        <p className="text-gray-600 mt-2">
          {product.description}
        </p>

        {/* Rating */}
        <div className="mt-3 flex items-center gap-2">
          <span className="bg-green-600 text-white px-2 py-1 text-sm rounded">
            ★ {product.rating}
          </span>
          <span className="text-sm text-gray-500">
            ({product.reviewCount} reviews)
          </span>
        </div>

        {/* Price */}
        <div className="mt-5 flex items-center gap-3">
          <span className="text-3xl font-bold">
            ${product.price}
          </span>

          <span className="line-through text-gray-400">
            ${product.oldPrice}
          </span>

          <span className="text-green-600 text-sm font-medium">
            {product.discount}% OFF
          </span>
        </div>

        {/* STOCK */}
        <p className="mt-2 text-sm text-gray-500">
          {product.stock > 0
            ? `In stock (${product.stock} left)`
            : "Out of stock"}
        </p>

        {/* SIZES */}
        <div className="mt-6">
          <p className="font-medium mb-2">Select Size</p>
          <div className="flex gap-2 flex-wrap">
            {product.sizes?.map((size) => (
              <button
                key={size}
                className="border px-3 py-1 rounded hover:bg-black hover:text-white transition"
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* COLORS */}
        <div className="mt-6">
          <p className="font-medium mb-2">Colors</p>
          <div className="flex gap-3">
            {product.colors?.map((c, i) => (
              <div
                key={i}
                className="w-6 h-6 rounded-full border"
                style={{ backgroundColor: c.hex || c.color }}
              />
            ))}
          </div>
        </div>

        {/* BUTTONS */}
        <div className="mt-8 flex gap-3">
          <button onClick={()=>dispatch(addToCart(product))} className="flex-1 bg-black text-white py-3 rounded-lg hover:bg-gray-800">
            Add to Cart
          </button>

          <button className="px-4 border rounded-lg">
            ♥
          </button>
        </div>

        {/* SHIPPING */}
        <div className="mt-6 text-sm text-gray-600 space-y-1">
          <p>🚚 {product.shipping?.estimatedDelivery}</p>
          <p>↩ {product.shipping?.returnPolicy}</p>
          {product.shipping?.freeShipping && (
            <p>✔ Free shipping available</p>
          )}
        </div>

        {/* HIGHLIGHTS */}
        <div className="mt-8">
          <h3 className="font-semibold mb-2">Highlights</h3>
          <ul className="list-disc pl-5 text-sm text-gray-600 space-y-1">
            {product.highlights?.map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
        </div>

        {/* LONG DESCRIPTION */}
        <div className="mt-8">
          <h3 className="font-semibold mb-2">Description</h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            {product.longDescription}
          </p>
        </div>

      </div>
    </div>
    </>
  );
};