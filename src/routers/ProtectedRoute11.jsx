import React, { useEffect, useState, useLayoutEffect } from "react";
import { Route, useNavigate } from "react-router-dom";
// import { Base_URI } from './../constant.js';
import axios from "axios";
import { getCurrentUser } from "./../api.js";
import useStoreAction from "./../stores/userStore.js";
import useStoreActionMessage from "../stores/ActionMessages";

const ProtectedRoute = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { isLogin, addLoggedInUserAction } = useStoreAction((state) => state);
  const addMessageAction = useStoreActionMessage(
    (state) => state.addMessageAction
  );

  useEffect(() => {
    if (!isLogin) {
      (async () => {
        setLoading(true);
        try {
          let Auth_data = await localStorage.getItem("Authorized_data");
          if (Auth_data != undefined) {
            const res = await getCurrentUser(Auth_data);
            // && res.data.data.user.userRole.UserType === "Admin"
            if (
              res?.data?.data?.user != undefined &&
              res.data.data.user.userRole.UserType === "Admin"
            ) {
              addLoggedInUserAction(
                { ...res.data.data.user, ...JSON.parse(Auth_data) },
                true
              );
              setLoading(false);
            } else {
              setLoading(false);
              addMessageAction("Authorization is not valid!", "error");
              localStorage.removeItem("Authorized_data");
              navigate("/login");
            }
          } else {
            setLoading(false);
            navigate("/login");
          }
        } catch (error) {
          console.log(error);
          setLoading(false);
          // if(localStorage.getItem("Authorized_data") == undefined){
          navigate("/login");
          // }
        }
      })();
    }
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[100vh]">
        <p>Loading...</p>
      </div>
    );
  }

  return <>
  {children}
  </>;
};

export default ProtectedRoute;
