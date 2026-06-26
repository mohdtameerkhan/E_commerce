import { useEffect, useState } from "react";
import { getNavList } from "../../api/NavList";
import { NavLink } from "react-router-dom";

export const NavList = () => {
  const [navList, setNavList] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const response = await getNavList();
      setNavList(response?.data?.categories || []);
    };

    fetchData();
  }, []);
// we could-----------
  const colors = [
    "bg-red-100 text-red-600",
    "bg-orange-100 text-orange-600",
    "bg-yellow-100 text-yellow-600",
    "bg-green-100 text-green-600",
    "bg-blue-100 text-blue-600",
    "bg-purple-100 text-purple-600",
    "bg-pink-100 text-pink-600",
  ];

  return (
    <nav className="bg-white shadow-sm border-b sticky top-0 z-50 ">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-4 px-6 py-4 overflow-x-auto scrollbar-hide">
        {navList?.map((item, index) => (
          <NavLink
           to={`/categories/${item.slug}`}
            //to={item.slug}
            key={item.id}
            className={`
              cursor-pointer whitespace-nowrap
              px-4 py-2 rounded-full font-medium
              transition-all duration-200
              hover:shadow-md
              active:scale-95
              ${colors[index % colors.length]}
            `}
          >
            {item.name}
          </NavLink>
          
        ))}
      </div>
    </nav>
  );
};