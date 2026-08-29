import { useEffect, useState } from "react";
import { getSuggestionapi } from "../../api/suggestion/suggestion";
import { Suggestionres } from "../../types/suggestiontype";


export const Suggestion = () => {
  const [suggestdata, setSuggestdata] = useState<Suggestionres[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getSuggestionapi();
      setSuggestdata(data.suggestion);
    };

    fetchData();
  }, []);

  return (
    <section className="max-w-6xl mx-auto px-4 py-8 bg-green-600 rounded-2xl">
      {/* Main Container */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        {/* Heading */}
        <h2 className="text-3xl font-bold mb-6">
          Suggested For You
        </h2>

        {/* Images Container */}
        <div className="flex gap-5 overflow-x-auto pb-2 scrollbar-hide">
          {suggestdata.map((item) => (
            <div
              key={item.id}
              className="min-w-55 h-55 bg-gray-100 rounded-2xl flex items-center justify-center p-4 hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              <img
                src={item.image}
                alt=""
                className="max-w-full max-h-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};