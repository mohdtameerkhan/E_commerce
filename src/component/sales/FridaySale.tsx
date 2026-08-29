import { useEffect, useState } from "react";

import {fridaySaleItem} from '../../types/fridaytype'
import { getFridayapi } from "../../api/fsale/fridaysale";

export const FridaySale = () => {

  const [fridata, setFriData] = useState<fridaySaleItem[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getFridayapi();
      //console.log(data)
      setFriData(data?.fridaySale);
    };

    fetchData();
  }, []);

  return (
    <div className="py-10">
      
      <div className="max-w-6xl mx-auto px-4 overflow-hidden">

        <h2 className="text-2xl font-bold mb-6">
          🔥 Friday Sale
        </h2>

        <div className="overflow-hidden">

          <div className="flex animate-scroll gap-6 w-max">

            {[...fridata,...fridata].map((item, index) => (
              <div
                key={index}
                className="w-56 h-56 flex-shrink-0 rounded-2xl bg-gray-50 shadow-md overflow-hidden hover:scale-105 transition duration-300"
              >
                
                <img
                  src={item.image}
                  alt=""
                  className="w-full h-full object-contain p-4"
                />

              </div>
            ))}

          </div>

        </div>
      </div>
    </div>
  );
};