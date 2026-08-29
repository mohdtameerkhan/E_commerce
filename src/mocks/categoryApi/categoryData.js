export const categoryData = {
  men: {
    category: { id: 1, name: "Men", slug: "men" },

    banners: [
      { id: 1, title: "Men's Fashion Sale", img:'/men/big_m.jpg'},
      { id: 2, title: "New Arrivals", img:'/men/big_m2.webp' },
      { id: 3, title: "Premium Brands", img:'/men/big_m3.jpg'},
    ],

    sections: [
      { id: 1, name: "Jeans",    slug: "jeans",  img:'/men/m_C_4.jpg' },
      { id: 2, name: "T-Shirts", slug: "tshirts",  img:'/men/m_c_1.jpg'},
      { id: 3, name: "Shirts", slug: "shirts",  img:'/men/m_c_5.jpg' },
      { id: 4, name: "Shoes", slug: "shoes",  img:'/men/m_c_2.jpg'},
      { id: 5, name: "Caps", slug: "cap",  img:'/men/m_c_3.jpg' },
    ],

    // subCategory: [
    //   id:1, 
    // ]

    featuredProducts: [
      { id: 101, name: "Slim Fit Jeans", brand: "Levi's", price: 39.99, oldPrice: 59.99, rating: 4.6 },
      { id: 102, name: "Cotton T-Shirt", brand: "Nike", price: 19.99, oldPrice: 29.99, rating: 4.5 },
      { id: 103, name: "Casual Shirt", brand: "H&M", price: 24.99, oldPrice: 39.99, rating: 4.7 },
      { id: 104, name: "Running Shoes", brand: "Adidas", price: 69.99, oldPrice: 99.99, rating: 4.8 },
    ],
  },

  women: {
    category: { id: 2, name: "Women", slug: "women" },

    banners: [
      { id: 1, title: "Women's Collection", img:"/women/download (3).jpg", },
      { id: 2, title: "New Season", img:"/women/Website banner ideas_ fashion outfits inspiration_ dusty pink_ Banner ideas_ Outfit ideas.jpg", },
      { id: 3, title: "Exclusive Deals", img:"/women/Pehrwaas Studio.jpg", },
    ],

    sections: [
      { id: 1, name: "Dresses", slug: "dresses", image: "" },
      { id: 2, name: "Tops", slug: "tops", image: "" },
      { id: 3, name: "Jeans", slug: "jeans", image: "" },
      { id: 4, name: "Heels", slug: "heels", image: "" },
      { id: 5, name: "Handbags", slug: "handbags", image: "" },
    ],

    featuredProducts: [
      { id: 201, name: "Floral Dress", brand: "Zara", price: 49.99, oldPrice: 69.99, rating: 4.7 },
      { id: 202, name: "Casual Top", brand: "H&M", price: 22.99, oldPrice: 34.99, rating: 4.6 },
      { id: 203, name: "Skinny Jeans", brand: "Levi's", price: 44.99, oldPrice: 59.99, rating: 4.8 },
      { id: 204, name: "Leather Handbag", brand: "Guess", price: 79.99, oldPrice: 99.99, rating: 4.9 },
    ],
  },


  ////////////////////////////////////category--------------------

  kids: {
    category: { id: 3, name: "Kids", slug: "kids" },

    banners: [
      { id: 1, title: "Kids Fashion", img:"/kids/XYH _ 2022 Summer Collection夏の新作がお得.jpg" },
      { id: 2, title: "Play Time", img:"/kids/download (1).jpg" },
      { id: 3, title: "Discount Zone", img:"/kids/Bannière de la semaine des enfants en rendu 3d pour une campagne de marketing au Brésil en portugais _ PSD Premium.webp" },
    ],

    sections: [
      { id: 1, name: "T-Shirts", slug: "tshirts", image: "" },
      { id: 2, name: "Shorts", slug: "shorts", image: "" },
      { id: 3, name: "Shoes", slug: "shoes", image: "" },
      { id: 4, name: "Toys", slug: "toys", image: "" },
    ],

    featuredProducts: [
      { id: 301, name: "Kids T-Shirt", brand: "H&M", price: 9.99, rating: 4.4 },
      { id: 302, name: "Cartoon Shorts", brand: "Zara Kids", price: 12.99, rating: 4.5 },
    ],
  },

  electronics: {
    category: { id: 4, name: "Electronics", slug: "electronics" },

    banners: [
      { id: 1, title: "Electronics Sale", img:"/electronics/download (2).webp" },
      { id: 2, title: "Smart Devices", img:"/electronics/download (1).webp" },
    ],

    sections: [
      { id: 1, name: "Mobiles", slug: "mobiles", image: "" },
      { id: 2, name: "Laptops", slug: "laptops", image: "" },
      { id: 3, name: "Headphones", slug: "headphones", image: "" },
      { id: 4, name: "Watches", slug: "smartwatches", image: "" },
    ],

    featuredProducts: [
      { id: 401, name: "iPhone 14", brand: "Apple", price: 999, rating: 4.9 },
      { id: 402, name: "Gaming Laptop", brand: "Asus", price: 1200, rating: 4.7 },
    ],
  },



//----------------------------------------------beauty--------------------------




  beauty: {
    category: { id: 5, name: "Beauty", slug: "beauty" },

    banners: [
      { id: 1, title: "Glow Up Sale", img:"/beauty/Summer Collection.webp" },
      
    ],

    sections: [
      { id: 1, name: "Makeup", slug: "makeup", image: "" },
      { id: 2, name: "Skincare", slug: "skincare", image: "" },
      { id: 3, name: "Perfume", slug: "perfume", image: "" },
    ],

    featuredProducts: [
      { id: 501, name: "Lipstick Set", brand: "Maybelline", price: 14.99, rating: 4.6 },
    ],
  },

  homeLiving: {
    category: { id: 6, name: "Home & Living", slug: "home-living" },

    banners: [
      { id: 1, title: "Home Upgrade", subtitle: "Make It Beautiful" },
    ],

    sections: [
      { id: 1, name: "Furniture", slug: "furniture", image: "" },
      { id: 2, name: "Kitchen", slug: "kitchen", image: "" },
      { id: 3, name: "Decor", slug: "decor", image: "" },
    ],

    featuredProducts: [
      { id: 601, name: "Modern Sofa", brand: "Ikea", price: 499, rating: 4.5 },
    ],
  },

  sports: {
    category: { id: 7, name: "Sports", slug: "sports" },

    banners: [
      { id: 1, title: "Sports Gear", subtitle: "Train Harder" },
    ],

    sections: [
      { id: 1, name: "Shoes", slug: "sports-shoes", image: "" },
      { id: 2, name: "Gym Wear", slug: "gym-wear", image: "" },
      { id: 3, name: "Equipment", slug: "equipment", image: "" },
    ],

    featuredProducts: [
      { id: 701, name: "Running Shoes", brand: "Nike", price: 89, rating: 4.8 },
    ],
  },
};