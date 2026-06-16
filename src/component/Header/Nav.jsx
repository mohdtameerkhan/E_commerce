import { GrUserManager } from "react-icons/gr";
import { FaRegHeart } from "react-icons/fa";
import { FiShoppingCart } from "react-icons/fi";

export const Nav = () => {
  return (
    <nav className="flex items-center justify-between px-8 py-4 shadow-md bg-white">
      
      {/* Logo */}
      <h1 className="text-2xl font-bold text-gray-800 cursor-pointer">
        L2Legend
      </h1>

      {/* Search Box */}
      <div className="w-1/3">
        <input
          type="text"
          placeholder="Search products..."
          className="w-full rounded-full border border-gray-300 px-5 py-2 outline-none focus:border-black"
        />
      </div>

      {/* Icons */}
      <ul className="flex items-center gap-6 text-2xl text-gray-700">
        <li className="cursor-pointer hover:text-black transition">
          <GrUserManager />
        </li>

        <li className="cursor-pointer hover:text-red-500 transition">
          <FaRegHeart />
        </li>

        <li className="cursor-pointer hover:text-green-600 transition">
          <FiShoppingCart />
        </li>
      </ul>
      
    </nav>
  );
};