import React, { useEffect, useState } from 'react';
import TotalUsers from '../components/dashboard/TotalUsers';
import { getAllUsers } from './../api';  

const Dashboard = () => {
const [users,setUsers]=useState([]);
  useEffect(() => {
    const fetchTotalUsers = async () => {
      try {
        const response = await getAllUsers(); 
        console.log("Fetched Users: ", response.data); // Check structure of data
        setUsers(response.data.data.users);
        
      } catch (err) {
        console.error("Error fetching total users:", err);
        
      }
    };

    fetchTotalUsers();
  }, []);
  
  return (
    <div className="min-h-screen bg-white p-8">
      {console.log("users=====",users)}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <TotalUsers title={"Total Customer"} count={users.filter(item=>item.role.UserType !=="Admin" && item.role.UserType==="User").length} />
          <TotalUsers title={"Total Active Customer"} count={users.filter(item=>item.role.UserType !=="Admin" && item.role.UserType==="User" && item.isActive).length} />
          <TotalUsers title={"Total Officer"} count={users.filter(item=>item.role.UserType !=="Admin" && item.role.UserType==="Officer").length} />
          <TotalUsers title={"Total Active Officer"} count={users.filter(item=>item.role.UserType !=="Admin" && item.role.UserType==="Officer" && item.isActive).length} />
      </div>
     
    </div>
  );
};

export default Dashboard;
