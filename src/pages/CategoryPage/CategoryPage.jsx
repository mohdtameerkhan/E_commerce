import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { NavList } from "../../component/Header/NavList";
import { categoryApiData } from "../../api/getCategory/categoryApiData";

export const CategoryPage = () => {
  const { slug } = useParams();
  const [data, setCatData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const res = await categoryApiData(slug);
      setCatData(res?.data);
    };

    fetchData();
  }, [slug]);

  if (!data) {
    return (
      <div className="p-6 text-center text-gray-500">
        Loading category...
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <NavList />

      {/* HERO BANNERS */}
      <div className="px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {data?.banners?.map((banner) => (
            <div
              key={banner.id}
              className="relative rounded-xl overflow-hidden shadow-md  bg-gray-200"
            >
              <img
                src={banner.img}
                alt="banner"
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-black/20"></div>
            </div>
          ))}
        </div>
      </div>
      
      {/* SECTIONS */}
     <div className="px-4 py-6">
  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
   {data?.sections?.map((section) => (
  <Link
    key={section.id}
    to={`/categories/${slug}/${section.slug}`}
    className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-3 text-center block"
  >
    <div className="w-16 h-16 mx-auto rounded-xl flex items-center justify-center overflow-hidden">
      <img
        src={section.img}
        alt={section.name}
        className="w-full h-full object-cover"
      />
    </div>

    <p className="text-sm mt-2 font-medium text-gray-700">
      {section.name}
    </p>
  </Link>
))}
  </div>
</div>
</div>);};