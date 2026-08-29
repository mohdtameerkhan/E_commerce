import { authBase } from "./axios";


let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {

  failedQueue.forEach((promise) => {

    if(error){
      promise.reject(error);
    } else {
      promise.resolve(token);
    }
  });
  failedQueue = [];
};





// ================= REQUEST INTERCEPTOR =================

authBase.interceptors.request.use(

(config) => {


  const publicRoutes = [
    "/login",
    "/register",
    "/refresh"
  ];


  const isPublicRoute = publicRoutes.some((route)=>
    config.url.includes(route)
  );



  if(!isPublicRoute){


    const token =
      localStorage.getItem("token");



    if(token){

      config.headers.Authorization =
        `Bearer ${token}`;

    }

  }



  return config;


},


(error)=>Promise.reject(error)

);






// ================= RESPONSE INTERCEPTOR =================


authBase.interceptors.response.use(

(response)=>response,


async(error)=>{


  const originalRequest =
    error.config;



  if(
    error.response?.status === 401 &&
    !originalRequest._retry
  ){


    originalRequest._retry = true;



    if(isRefreshing){


      return new Promise((resolve,reject)=>{


        failedQueue.push({
          resolve,
          reject
        });


      })
      .then((token)=>{


        originalRequest.headers.Authorization =
          `Bearer ${token}`;


        return authBase(originalRequest);


      });


    }





    isRefreshing = true;



    try{


      console.log("Refreshing token...");



      const refreshToken =
        localStorage.getItem("refreshToken");



      const res =
        await authBase.post("/refresh",{
          refreshToken
        });



      const newAccessToken =
        res.data.data.accessToken;



      localStorage.setItem(
        "token",
        newAccessToken
      );



      processQueue(
        null,
        newAccessToken
      );



      originalRequest.headers.Authorization =
        `Bearer ${newAccessToken}`;



      return authBase(originalRequest);



    }

    catch(refreshError){


      processQueue(
        refreshError,
        null
      );


      localStorage.removeItem("token");

      localStorage.removeItem("refreshToken");


      window.location.href="/loginPage";


      return Promise.reject(refreshError);


    }

    finally{


      isRefreshing=false;


    }


  }



  return Promise.reject(error);


});