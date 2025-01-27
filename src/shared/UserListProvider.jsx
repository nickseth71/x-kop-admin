import React, { createContext, useState, useContext, useEffect } from "react";
import useHttpRequest from "../hooks/useHttpRequest";

const UserListContext = createContext(null);

function UserListProvider({ children }) {
  const [userList, setUserList] = useState(null);
  const { data, fetchData } = useHttpRequest();

  const fetchAllUser = async (perPage = 5, page = 1) => {
    console.log(`Fetching data for perPage=${perPage}, page=${page}`);
    const cachedData = sessionStorage.getItem("userList");
    if (cachedData) {
      console.log("Using cached data.");
      setUserList(JSON.parse(cachedData));
    } else {
      const response = await fetchData(`/api/v1/users/get-all-user?perPage=${perPage}&page=${page}`);
      console.log("API Response:", response);
    }
  };

  useEffect(() => {
    if (data) {
      console.log("Setting user list from API response.");
      setUserList(data);
      sessionStorage.setItem("userList", JSON.stringify(data));
    }
  }, [data]);

  useEffect(() => {
    (async () => {
      const cachedData = sessionStorage.getItem("userList");
      if (cachedData) {
        console.log("Initializing with cached data.");
        setUserList(JSON.parse(cachedData));
      } else {
        fetchAllUser();
      }
    })();
  }, []);

  useEffect(() => {
    const handleBeforeUnload = (event) => {
      event.preventDefault();
      event.returnValue = "";
      sessionStorage.removeItem("userList");
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  return (
    <UserListContext.Provider value={{ userList, fetchAllUser }}>
      {children}
    </UserListContext.Provider>
  );
}

export { UserListProvider };
export const useUserList = () => useContext(UserListContext);
