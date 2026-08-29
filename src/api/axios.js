// /////////////////  mock handler basr Url----------

// import axios from "axios";

// export const api = axios.create({
//   baseURL: "/api",
// });


// // --------------------------auth base url---------------------

// export const authBase = axios.create({ 
//   baseURL:"http://localhost:4000/api/v1/auth"
// })

import axios from "axios";


// Mock API
export const api = axios.create({
  baseURL: "/api",
});


// Auth API
export const authBase = axios.create({
  baseURL: "http://localhost:4000/api/v1/auth",
  withCredentials: true, // send refresh token cookie
});