import { useEffect, useState } from "react";
import { FaInstagram, FaFacebook, FaLinkedin } from "react-icons/fa";
import { LuTwitter } from "react-icons/lu";
import { getMainNav } from "../../api/mainNavApi";

export const MainNav = () => {
  const [data, setData] = useState(null);

  const iconMap = {
    instagram:<FaInstagram/>,
    facebook:<FaFacebook/>,
    linkedin:<FaLinkedin/>,
    twitter:<LuTwitter/>
  }
  


  useEffect(() => {
    async function fetchData() {
      try {
        // const response = await api.get("/main-nav");
        const response = await getMainNav();
        setData(response.data);
      } catch (error) {
        console.error("Error fetching nav data:", error);
      }
    }
    fetchData();
  }, []);
//--------------------USING MAP HRE TO ITERATE THE SOCIAL LINKS ---AND ICONS-----------
  const icons = data?.socialLinks?.map((item) => {

     const icon = iconMap[item.platform]

     return(
      <li key={item.id}>
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-blue-500 transition-colors"
      >
        {icon}
      </a>
    </li>
     )
    
});

  return (
    <nav className="bg-gray-900 text-white px-6 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Social Links */}
        <ul className="flex items-center gap-4">
          {icons}
        </ul>

        {/* Shipping Message */}
        <h1 className="text-sm font-medium">
          {data?.shippingMessage}
        </h1>

        {/* Language & Currency */}
        <div className="flex items-center gap-3">
          <select className="bg-gray-800 border border-gray-700 rounded px-2 py-1 text-sm">
            {data?.currencies?.map((currency, index) => (
              <option key={index}>{currency}</option>
            ))}
          </select>

          <select className="bg-gray-800 border border-gray-700 rounded px-2 py-1 text-sm">
            {data?.languages?.map((language, index) => (
              <option key={index}>{language}</option>
            ))}
          </select>
        </div>
      </div>
    </nav>
  );
};