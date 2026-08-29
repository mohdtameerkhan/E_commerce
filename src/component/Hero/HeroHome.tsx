import { useEffect, useState } from "react";
import { getHeroApi } from "../../api/heroApi/hero";
import {Hero} from '../../types/hero'

export const HeroHome = () => {
  const [heroData, setHeroData] = useState<Hero[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
 

  useEffect(() => {
    const fetchData = async () => {
      const response = await getHeroApi();
      //console.log(response.hero)
      setHeroData(response.hero);
    };

    fetchData();
  }, []);
///////////////////////slider //////////////////////////


  useEffect(()=>{

   // if (heroData.length === 0) return;

   const interval  = setInterval(()=>{
   setCurrentIndex((prev)=>(prev + 1) % heroData.length)
  },4000);
    
    return ()=> clearInterval(interval);

  },[heroData])

  if (heroData.length === 0) return null;
  const item = heroData[currentIndex];

///////////////////////////////return / ///////////////////
  return (
    <div className="w-full flex justify-center mt-3">
  <div className="w-full max-w-6xl px-4">
    <div className="relative">
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-100 object-cover rounded-2xl shadow-lg"
      />

      <h1 className="absolute top-10 left-10 text-black text-3xl font-bold">
        {item.title} <br />
        {item.subtitle}
      </h1>
    </div>
  </div>
</div>
  );

  // auto slide
//   useEffect(() => {
//     if (heroData.length === 0) return;

//     const interval = setInterval(() => {
//       setCurrentIndex((prev) => (prev + 1) % heroData.length);
//     }, 3000);

//     return () => clearInterval(interval);
//   }, [heroData]);

//   if (heroData.length === 0) return null;

//   const item = heroData[currentIndex];

//   return (
//     <div className="w-full flex justify-center mt-3">
//   <div className="w-full max-w-6xl px-4">
//     <div className="relative">
//       <img
//         src={item.image}
//         alt={item.title}
//         className="w-full h-100 object-cover rounded-2xl shadow-lg"
//       />

//       <h1 className="absolute top-10 left-10 text-black text-3xl font-bold">
//         {item.title} <br />
//         {item.subtitle}
//       </h1>
//     </div>
//   </div>
// </div>
//   );
};