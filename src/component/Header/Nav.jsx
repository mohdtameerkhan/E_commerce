  import { GrUserManager } from "react-icons/gr";
  import { FaRegHeart } from "react-icons/fa";
  import { FiShoppingCart } from "react-icons/fi";
  import { Link, NavLink, useNavigate } from "react-router-dom";
  import { useSelector } from "react-redux";
  import { selectCartCount } from "../../features/cart/cartSelector";
  import { useContext } from "react";
  import { AuthContext } from "../../context/AuthContext";


  export const Nav = () => {

  const navigate = useNavigate(); 
  const cartCount = useSelector(selectCartCount)
  const {user} = useContext(AuthContext)

 

    return (
      <nav className="flex items-center justify-between px-8 py-4 shadow-md bg-white">
        
        {/* Logo */}
        <Link to={'/'}   className="text-2xl font-bold text-gray-800 cursor-pointer">
          L2Legend
        </Link>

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

          <h1>{user?.name}</h1>

        <div onClick={()=> navigate('/userProfile')} className="cursor-pointer hover:text-black transition">
            <GrUserManager />
          </div>

          <NavLink to={'/wishListPage'}  className="cursor-pointer hover:text-red-500 transition">
            <FaRegHeart />
          </NavLink>
  
          <NavLink to="/cartPage" className="cursor-pointer hover:text-green-600 transition relative">
      
      <FiShoppingCart />

      {cartCount > 0 && (
        <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-2 rounded-full">
          {cartCount}
        
        </span>
      )}

    </NavLink>
        </div>
        
      </nav>
    );
  };