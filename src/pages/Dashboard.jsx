import React, { useEffect, useState } from 'react';
import TotalUsers from '../components/dashboard/TotalUsers';
import { getAllUsers } from './../api';  
import { FaUser, FaUserCheck, FaUserShield, FaUserCog } from 'react-icons/fa';
import { useLoading } from '../shared/LoadingProvider';

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const { loading, setLoading } = useLoading(); // Use global loading state

  useEffect(() => {
    const fetchTotalUsers = async () => {
      setLoading(true); // Show loading
      try {
        const response = await getAllUsers(); 
        console.log("API Response:", response.data.data.users);
        setUsers(response.data.data.users);
      } catch (err) {
        console.error("Error fetching total users:", err);
      } finally {
        setLoading(false); // Hide loading
      }
    };

    fetchTotalUsers();
  }, []);

  // Helper functions to filter users
  const getTotalCustomers = () => users.filter(user => user.role?.UserType !== "Admin" && user.role?.UserType === "User").length;
  const getActiveCustomers = () => users.filter(user => user.role?.UserType !== "Admin" && user.role?.UserType === "User" && user.isActive).length;
  const getTotalOfficers = () => users.filter(user => user.role?.UserType !== "Admin" && user.role?.UserType === "Officer").length;
  const getActiveOfficers = () => users.filter(user => user.role?.UserType !== "Admin" && user.role?.UserType === "Officer" && user.isActive).length;

  return (
    <div className="min-h-screen bg-white p-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <TotalUsers 
          title={"Total Customer"} 
          count={getTotalCustomers()} 
          icon={<FaUser className="text-red-600" />} 
        />
        <TotalUsers 
          title={"Total Active Customer"} 
          count={getActiveCustomers()} 
          icon={<FaUserCheck className="text-green-500" />} 
        />
        <TotalUsers 
          title={"Total Officer"} 
          count={getTotalOfficers()} 
          icon={<FaUserShield className="text-red-600" />} 
        />
        <TotalUsers 
          title={"Total Active Officer"} 
          count={getActiveOfficers()} 
          icon={<FaUserCog className="text-green-600" />} 
        />
      </div>
    </div>
  );
};

export default Dashboard;
