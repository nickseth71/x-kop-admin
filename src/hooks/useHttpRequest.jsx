// import { useState, useEffect } from 'react';
// import axios from 'axios';
// import { Base_URI } from '../constant';
// import { useAuth } from '../shared/AuthProvider';
// import  useNotify from './Notify';
// import { useLoading } from '../shared/LoadingProvider';

// const useHttpRequest = () => {
//   // const [loading, setLoading] = useState(false);
//   const {setLoading} = useLoading();
//   const [error, setError] = useState(null);
//   const [data, setData] = useState(null);
//   const {Toast} = useNotify();
//   const {user} = useAuth();


//   const fetchData = async (endpoint, method = 'GET', requestData = null) => {
//     setLoading(true);
     
//     try {
//       let response;
//       if (method === 'GET') {
//         response = await axios.get(Base_URI+endpoint, { headers: {
//       'Content-Type': 'application/json',
//       Authorization: `Bearer ${user.accessToken}`,
//     } });
//       } else if (method === 'POST') {
//         response = await axios.post(Base_URI+endpoint, requestData, {  headers: {
//             'Content-Type': 'application/json',
//             Authorization: `Bearer ${user.accessToken}`,
//           } });
//       } else if(method === "PUT"){
//         response = await axios.put(Base_URI+endpoint, requestData, {  headers: {
//           'Content-Type': 'application/json',
//           Authorization: `Bearer ${user.accessToken}`,
//         } });
//       }
//        else if(method === "DELETE"){
//         response = await axios.delete(Base_URI+endpoint, {  headers: {
//           'Content-Type': 'application/json',
//           Authorization: `Bearer ${user.accessToken}`,
//         } });
//       }
//       else if(method === "PATCH"){
//         response = await axios.patch(Base_URI+endpoint, requestData, {  headers: {
//           'Content-Type': 'application/json',
//           Authorization: `Bearer ${user.accessToken}`,
//         } });
//       }
//       setData(response.data.data);
//     } catch (error) {
//       Toast(error.response.statusText,"error")
//       setError(error.response.statusText);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return { data, fetchData };
// };

// export default useHttpRequest;


import { useState } from 'react';
import { appAxios } from '../auth/apiInterceptors.js'; 
import { useAuth } from '../shared/AuthProvider';
import useNotify from './Notify';
import { useLoading } from '../shared/LoadingProvider';

const useHttpRequest = () => {
  const { setLoading } = useLoading();
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  const { Toast } = useNotify();
  // const { user } = useAuth();

  const fetchData = async (endpoint, method = 'GET', requestData = null) => {
    setLoading(true);

    try {
      const config = {
        url: endpoint,
        method: method,
        data: requestData,
        headers: {
          'Content-Type': 'application/json',
        },
      };

      const response = await appAxios(config); 
      setData(response.data.data);
    } catch (error) {
      const errorMessage =
        error.response?.statusText || error.message || 'An error occurred';
      Toast(errorMessage, 'error');
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return { data, fetchData, error };
};

export default useHttpRequest;

