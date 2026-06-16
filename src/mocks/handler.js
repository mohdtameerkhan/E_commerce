import { http, HttpResponse } from "msw";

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

      languages: ["English", "Arabic"],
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
        { id: 6, name: "Home & Living", slug: "home-living" },
        { id: 7, name: "Sports", slug: "sports" },
      ],
    });
  }),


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














];