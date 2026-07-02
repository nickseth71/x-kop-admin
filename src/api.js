// import { Base_URI } from './constant.js';
// import axios from 'axios';

// export const getCurrentUser = (Auth_data)=>{
//     return axios({
//         method: 'GET',
//         url: `${Base_URI}/api/v1/users/current-user`,
//         headers: {
//           'Content-Type':'application/json',
//           'Authorization': `Bearer ${JSON.parse(Auth_data).accessToken}`
//         }
//       });
// }

// export const refreshToken = (data)=>{
//   return axios({
//       method: 'POST',
//       url: `${Base_URI}/api/v1/users/refresh-token`,
//       headers: {
//         'Content-Type':'application/json',
//       },
//       data
//     });

// }

// export const updateAvatar = async (Auth_data,data) => {
//   console.log("Auth_data :" + Auth_data);

//   return await axios({
//     method: 'PATCH',
//     url: `${Base_URI}/api/v1/users/avatar`,
//     headers: {
//       'Content-Type': 'multipart/form-data',
//       'Authorization': `Bearer ${Auth_data}`,
//     },
//     data
//   });

// };

// // For userDialog.jsx
// export const updateUserDetails = async (Auth_data, userData) => {
//   console.log("Auth_data :" + Auth_data);
//   console.log("userData :" + userData);

//   return await axios({
//     method: 'PATCH',
//     url: `${Base_URI}/api/v1/users/update-account`,
//     headers: {
//       'Content-Type': 'application/json',
//       'Authorization': `Bearer ${Auth_data}`,
//     },
//     data: userData
//   });

// };

import { appAxios } from "./auth/apiInterceptors.js";

export const getCurrentUser = () => {
  return appAxios.get("/api/v1/users/current-user");
};

export const getAllUsers = async () => {
  return await appAxios.get("/api/v1/users/get-all-user");
};

export const updateAvatar = async (formData) => {
  return appAxios.patch("/api/v1/users/avatar", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const updateUserDetails = async (userData) => {
  return appAxios.patch("/api/v1/users/update-account", userData);
};

export const getAbsenseOfficers = async () => {
  return appAxios.get("/api/v1/officer-available/absences");
};

export const updateAbsenseStatus = async (id, data) => {
  return appAxios.put(`/api/v1/officer-available/absences/${id}`, data);
};

export const deleteAbsenseOfficer = async (id) => {
  return appAxios.delete(`/api/v1/officer-available/absences/${id}`);
};

export const removeAbsenseFromOfficer = async (officerId, absenseId) => {
  return appAxios.patch(`/api/officers/${officerId}`, {
    absenseId,
  });
};

// export const chatsApi = async () => {
//   return appAxios.get(`/api/v1/chats/get`);
// };

export const getConsultations = async (page = 1, limit = 10) => {
  return appAxios.get("/api/v1/consultation/consultList", {
    params: { page, limit },
    headers: { "Content-Type": "multipart/form-data" },
  });
};
// export const getConsultaionsByDate = async () =>{
//   return appAxios.post("/get-consultation-by-date");
// }
