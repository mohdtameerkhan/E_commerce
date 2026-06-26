import { Link } from "react-router-dom";

export const EmptyWishlist = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center bg-white rounded-2xl shadow-lg p-8">

        <div className="text-7xl mb-4">🤍</div>

        <h2 className="text-3xl font-bold text-gray-800">
          Your Wishlist is Empty
        </h2>

        <p className="mt-3 text-gray-500">
          You haven't saved any items yet. Start exploring and add your favorite products here.
        </p>

        <Link
          to="/"
          className="inline-block mt-8 bg-pink-500 hover:bg-pink-600 text-white font-semibold px-6 py-3 rounded-lg transition duration-300"
        >
          Discover Products
        </Link>
      </div>
    </div>
  );
};