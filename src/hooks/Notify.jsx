import React from 'react';
import { toast } from 'react-toastify';

function useNotify() {
  const Toast = (message, type) => {
    const commonProps = {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: false,
      draggable: true,
      theme: "colored",
    };

    if (type === "success") {
      toast.success(message, commonProps);
    } else {
      toast.error(message, commonProps);
    }
  };

  return { Toast };
}

export default useNotify;
