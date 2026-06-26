import { GrUserManager } from "react-icons/gr";
import { FaRegHeart } from "react-icons/fa";
import { FiShoppingCart } from "react-icons/fi";
import { NavLink } from "react-router-dom";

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
      <div className="flex items-center gap-6 text-2xl text-gray-700">
        <NavLink to={'/loginPage'} className="cursor-pointer hover:text-black transition">
          <GrUserManager />
        </NavLink>

        <NavLink to={'/wishListPage'}  className="cursor-pointer hover:text-red-500 transition">
          <FaRegHeart />
        </NavLink>
 
        <NavLink to={'/cartPage'} className="cursor-pointer hover:text-green-600 transition">
          <FiShoppingCart />
        </NavLink>
      </div>
      
    </nav>
  );
};