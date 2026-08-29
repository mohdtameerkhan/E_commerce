import { http, HttpResponse } from "msw";
import { categoryHandler } from "./categoryApi/categoryHandler";
import { productHandler } from "./productApi/productHandler";



export const handlers = [
  ///////////////////////////////////// Main Nav API
  http.get("/api/main-nav", () => {
    return HttpResponse.json({
      shippingMessage: "Free Shipping This Week Order Over - $50",

      socialLinks: [
        {
          id: 1,
          platform: "instagram",
          url: "https://instagram.com",
        },
        {
          id: 2,
          platform: "facebook",
          url: "https://facebook.com",
        },
        {
          id: 3,
          platform: "twitter",
          url: "https://twitter.com",
        },
        {
          id: 4,
          platform: "linkedin",
          url: "https://linkedin.com",
        },
      ],

      languages: ["English", " हिंदी"],
      currencies: ["USD", "KD"],
    });
  }),

  ///////////////////////////////////////// Categories API///////////////////


  http.get("/api/categories", () => {
    return HttpResponse.json({
      categories: [
        { id: 1, name: "Men", slug: "men" },
        { id: 2, name: "Women", slug: "women" },
        { id: 3, name: "Kids", slug: "kids" },
        { id: 4, name: "Electronics", slug: "electronics" },
        { id: 5, name: "Beauty", slug: "beauty" },
        { id: 6, name: "Home & Living", slug: "homeLiving" },
        { id: 7, name: "Sports", slug: "sports" },
      ],
    });
  }),


  /////////////////////////////////////////API  /////////  HERO  ////////////////////////

    /////////////////////////////////////////API    /////////  HERO  ////////////////////////


   http.get("/api/hero", () => {
    return HttpResponse.json({
      hero: [
      {
      id: 1,
      title: "Summer Sale",
      subtitle: "Up to 50% Off",
      image: "/images/banner-1.jpg"
    },
    {
      id: 2,
      title: "New Arrivals",
      subtitle: "Latest Fashion Trends",
      image: "/images/banner-2.jpg"
    },
    {
      id: 3,
      title: "Electronics Sale",
      subtitle: "Best Deals This Week",
      image: "/images/banner-3.jpg"
    }
      ],
    });
  }),

  ///////////////////////////////////products  /////////////////////////

  http.get("/api/featuredProducts", () => {
  return HttpResponse.json({
    products: [
      {
        id: 1,
        name: "Stylish Glasses",
        category: "glasses",
        image: "/icons/glasses.svg",
        url: "",
      },
      {
        id: 2,
        name: "Cosmetics",
        category: "earrings",
        image: "/icons/cosmetics.svg",
        url: "",
      },
      {
        id: 3,
        name: "Cap",
        category: "jeans",
        image: "/icons/hat.svg",
        url: "",
      },
      {
        id: 4,
        name: "Winter Jacket",
        category: "winter wear",
        image: "/icons/coat.svg",
        url: "",
      },
      {
        id: 5,
        name: "Frock",
        category: "Frock",
        image: "/icons/dress.svg",
        url: "",
      },
      {
        id: 6,
        name: "Perfume",
        category: "Perfume",
        image: "/icons/perfume.svg",
        url: "",
      },
      {
        id: 7,
        name: "Rings",
        category: "Perfume",
        image: "/icons/jewelry.svg",
        url: "",
      },
    ],
  });

}),

  ///////////////////////////////////////////friday sale ////////////////


http.get("/api/fridaySale", () => {
  return HttpResponse.json({
    fridaySale: [
      {
        id: 1,
        name: "Earbuds",
        category: "earbuds",
        image: "/Sale_image/earbuds.jpg",
        url: "",
      },
      {
        id: 2,
        name: "Headphone",
        category: "Headphone",
        image: "/Sale_image/headphone.jpg",
        url: "",
      },
      {
        id: 3,
        name: "Mouse",
        category: "Mouse",
        image: "/Sale_image/Mouse.jpg",
        url: "",
      },
      {
        id: 4,
        name: "Shoes",
        category: "Shoes",
        image: "/Sale_image/Shoes.jpg",
        url: "",
      },
      {
        id: 5,
        name: "Watch",
        category: "Watch",
        image: "/Sale_image/watch.jpg",
        url: "",
      },
      {
        id: 6,
        name: "Turkish HeadPhone",
        category: "Headphone",
        image: "/Sale_image/headphone.jpg",
        url: "",
      },
      {
        id: 7,
        name: "Sofa",
        category: "Sofa",
        image: "/Sale_image/sofa.jpg",
        url: "",
      },
    ],
  });
}),
///////////////////////////////////////suggestion //////////////



http.get("/api/suggestion", () => {
  return HttpResponse.json({
    suggestion: [
      {
        id: 1,
        name: "bottle",
        category: "bottle",
        image: "/suggestion/bottle.jpg",
        url: "",
      },
      {
        id: 2,
        name: "Frock",
        category: "frock",
        image: "/suggestion/frock.jpg",
        url: "",
      },
      {
        id: 3,
        name: "Slipper",
        category: "slipper",
        image: "/suggestion/slipper.jpg",
        url: "",
      },
      {
        id: 4,
        name: "Tshirt",
        category: "tshirt",
        image: "/suggestion/tshirt.jpg",
        url: "",
      },
      {
        id: 5,
        name: "Watch",
        category: "Watch",
        image: "/suggestion/watch.jpg",
        url: "",
      },
    ],
  });
}),


...categoryHandler,
...productHandler,


];