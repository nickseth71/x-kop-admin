import { useState } from 'react';
import { appAxios } from '../auth/apiInterceptors.js'; 
import useNotify from './Notify';
import { useLoading } from '../shared/LoadingProvider';

const useHttpRequest = () => {
  const { setLoading } = useLoading();
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  const { Toast } = useNotify();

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

