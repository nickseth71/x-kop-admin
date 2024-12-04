// import axios from "axios";
// import { Base_URI } from "../constant.js";
// export const appAxios = axios.create({
//     baseURL:Base_URI
// });

// export const refresh_tokens = async()=>{
//     try {
//         const refreshToken = await localStorage.getItem('Authorized_data');
//         const response =await axios.post(`${Base_URI}/users/refresh-token`, { refreshToken: refreshToken.refreshToken }, {
//             headers: {
//               'Content-Type': 'application/json',
//             },
//           });
//           const authData = {
//             accessToken: response.data.data.accessToken,
//             refreshToken: response.data.data.refreshToken,
//           };
//           await localStorage.setItem('Authorized_data', JSON.stringify(authData));
//           return authData.accessToken;
          
//     } catch (error) {
//         console.log("refresh token error");
//     }
// }

// appAxios.interceptors.request.use(async config =>{
//     const token = await localStorage.getItem('Authorized_data');
//     if(token?.accessToken){
//       config.headers.Authorization = `Bearer ${token.accessToken}`
//     }
//     return config;
// })

// appAxios.interceptors.response.use(
//     response => response,
//     async error=>{
//         if(error.response && error.status == 401){
//             try {
//                 const newToken = await refresh_tokens();
//                 if(newToken){
//                   error.config.headers.Authorization = `Bearer ${newToken}`;
//                   return axios(error.config);
//                 }
//             } catch (error) {
//                 console.log("Error Refreshing Token")
//             }
//         }
//         if(error.response && error.response.status != 401){
//             const message = error.response.message || "Token Expired";
//         }
//         return Promise.reject(error);
//     }
// )



import axios from "axios";
import { Base_URI } from "../constant.js";

export const appAxios = axios.create({
  baseURL: Base_URI,
});

// Helper function to refresh tokens
export const refreshTokens = async () => {
  try {
    const storedData = await localStorage.getItem("Authorized_data");
    const { refreshToken } = JSON.parse(storedData);
    const response = await axios.post(`${Base_URI}/api/v1/users/refresh-token`, { refreshToken }, {
      headers: { "Content-Type": "application/json" },
    });

    const authData = {
      accessToken: response.data.data.accessToken,
      refreshToken: response.data.data.refreshToken,
    };

    await localStorage.setItem("Authorized_data", JSON.stringify(authData));
    return authData.accessToken;
  } catch (error) {
    console.error("Error refreshing token:", error);
    throw error; // Let caller handle the failure
  }
};

// Request interceptor
appAxios.interceptors.request.use(async (config) => {
  const storedData = await localStorage.getItem("Authorized_data");
  const token = storedData ? JSON.parse(storedData).accessToken : null;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor
appAxios.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response && error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true; // Prevent infinite retries
      try {
        const newToken = await refreshTokens();
        if (newToken) {
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return appAxios(originalRequest); // Retry the failed request with the new token
        }
      } catch (refreshError) {
        console.error("Error during token refresh:", refreshError);
      }
    }

    return Promise.reject(error);
  }
);


