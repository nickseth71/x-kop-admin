// import React, { useEffect, useState } from 'react';
// import TotalUsers from '../components/dashboard/TotalUsers';
// import { getAllUsers } from './../api';
// import { FaUser, FaUserCheck, FaUserShield, FaUserCog } from 'react-icons/fa';
// import { useLoading } from '../shared/LoadingProvider';

// const Dashboard = () => {
//   const [users, setUsers] = useState([]);
//   const { loading, setLoading } = useLoading();

//   useEffect(() => {
//     const fetchTotalUsers = async () => {
//       setLoading(true); // Show loading
//       try {
//         const response = await getAllUsers();
//         console.log("API Response:", response.data.data.users);
//         setUsers(response.data.data.users);
//       } catch (err) {
//         console.error("Error fetching total users:", err);
//       } finally {
//         setLoading(false); // Hide loading
//       }
//     };

//     fetchTotalUsers();
//   }, []);

//   // Helper functions to filter users
//   const getTotalCustomers = () => users.filter(user => user.role?.UserType !== "Admin" && user.role?.UserType === "User").length;
//   const getActiveCustomers = () => users.filter(user => user.role?.UserType !== "Admin" && user.role?.UserType === "User" && user.isActive).length;
//   const getTotalOfficers = () => users.filter(user => user.role?.UserType !== "Admin" && user.role?.UserType === "Officer").length;
//   const getActiveOfficers = () => users.filter(user => user.role?.UserType !== "Admin" && user.role?.UserType === "Officer" && user.isActive).length;

//   return (
//     <div className="min-h-screen bg-white p-8">
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//         <TotalUsers
//           title={"Total Customer"}
//           count={getTotalCustomers()}
//           icon={<FaUser className="text-red-600" />}
//         />
//         <TotalUsers
//           title={"Total Active Customer"}
//           count={getActiveCustomers()}
//           icon={<FaUserCheck className="text-green-500" />}
//         />
//         <TotalUsers
//           title={"Total Officer"}
//           count={getTotalOfficers()}
//           icon={<FaUserShield className="text-red-600" />}
//         />
//         <TotalUsers
//           title={"Total Active Officer"}
//           count={getActiveOfficers()}
//           icon={<FaUserCog className="text-green-600" />}
//         />
//       </div>
//     </div>
//   );
// };

// export default Dashboard;

import React, { useEffect, useState } from "react";
import TotalUsers from "../components/dashboard/TotalUsers";
import { getAllUsers } from "../api";
import {
  Users,
  UserCheck,
  Shield,
  ShieldCheck,
  TrendingUp,
  CalendarDays,
} from "lucide-react";
import { useLoading } from "../shared/LoadingProvider";

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const { setLoading } = useLoading();

  useEffect(() => {
    const fetchTotalUsers = async () => {
      setLoading(true);

      try {
        const response = await getAllUsers();
        setUsers(response.data.data.users);
      } catch (err) {
        console.error("Error fetching users:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTotalUsers();
  }, []);

  const getTotalCustomers = () =>
    users.filter(
      (user) =>
        user.role?.UserType !== "Admin" &&
        user.role?.UserType === "User"
    ).length;

  const getActiveCustomers = () =>
    users.filter(
      (user) =>
        user.role?.UserType !== "Admin" &&
        user.role?.UserType === "User" &&
        user.isActive
    ).length;

  const getTotalOfficers = () =>
    users.filter(
      (user) =>
        user.role?.UserType !== "Admin" &&
        user.role?.UserType === "Officer"
    ).length;

  const getActiveOfficers = () =>
    users.filter(
      (user) =>
        user.role?.UserType !== "Admin" &&
        user.role?.UserType === "Officer" &&
        user.isActive
    ).length;

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#EEF0FF] p-8">

      {/* ===================== Banner ===================== */}

      <div className="bg-gradient-to-r from-[#9EA5D3] via-[#B3B8E5] to-[#D5D9F5] rounded-[30px] p-8 shadow-lg">

        <div className="flex justify-between items-center">

          <div>

            <h1 className="text-4xl font-bold text-[#1E2447]">
              Dashboard Overview
            </h1>

            <p className="text-[#36406F] mt-2 text-lg">
              Welcome back! Here's a quick overview of your platform.
            </p>

          </div>

          <div className="hidden lg:flex items-center gap-3 bg-white/60 px-5 py-3 rounded-2xl backdrop-blur">

            <CalendarDays className="text-[#1E2447]" />

            <span className="font-medium text-[#1E2447]">
              {new Date().toDateString()}
            </span>

          </div>

        </div>

      </div>

      {/* ===================== Stats ===================== */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">

        <TotalUsers
          title="Total Customers"
          count={getTotalCustomers()}
          icon={<Users size={28} />}
          color="#7B84C7"
        />

        <TotalUsers
          title="Active Customers"
          count={getActiveCustomers()}
          icon={<UserCheck size={28} />}
          color="#22C55E"
        />

        <TotalUsers
          title="Total Officers"
          count={getTotalOfficers()}
          icon={<Shield size={28} />}
          color="#F97316"
        />

        <TotalUsers
          title="Active Officers"
          count={getActiveOfficers()}
          icon={<ShieldCheck size={28} />}
          color="#0EA5E9"
        />

      </div>

      {/* ===================== Platform Activity ===================== */}

      {/* <div className="mt-8">

        <div className="bg-white rounded-[30px] shadow-lg p-8">

          <div className="flex items-center gap-3">

            <TrendingUp
              size={24}
              className="text-[#7B84C7]"
            />

            <h2 className="text-2xl font-bold text-[#1E2447]">
              Platform Activity
            </h2>

          </div>
                    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">

            <div className="flex items-center justify-between bg-[#F8F9FF] rounded-2xl px-6 py-5 hover:shadow-md transition">
              <div>
                <p className="text-sm text-gray-500">
                  Total Registered Users
                </p>

                <h3 className="text-3xl font-bold text-[#1E2447] mt-1">
                  {users.length}
                </h3>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-[#E6E8FA] flex items-center justify-center">
                <Users className="text-[#7B84C7]" size={28} />
              </div>
            </div>

            <div className="flex items-center justify-between bg-[#F8F9FF] rounded-2xl px-6 py-5 hover:shadow-md transition">
              <div>
                <p className="text-sm text-gray-500">
                  Customers
                </p>

                <h3 className="text-3xl font-bold text-[#1E2447] mt-1">
                  {getTotalCustomers()}
                </h3>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-[#E6E8FA] flex items-center justify-center">
                <UserCheck className="text-green-500" size={28} />
              </div>
            </div>

            <div className="flex items-center justify-between bg-[#F8F9FF] rounded-2xl px-6 py-5 hover:shadow-md transition">
              <div>
                <p className="text-sm text-gray-500">
                  Officers
                </p>

                <h3 className="text-3xl font-bold text-[#1E2447] mt-1">
                  {getTotalOfficers()}
                </h3>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-[#E6E8FA] flex items-center justify-center">
                <Shield className="text-orange-500" size={28} />
              </div>
            </div>

            <div className="flex items-center justify-between bg-[#F8F9FF] rounded-2xl px-6 py-5 hover:shadow-md transition">
              <div>
                <p className="text-sm text-gray-500">
                  Active Users
                </p>

                <h3 className="text-3xl font-bold text-[#1E2447] mt-1">
                  {getActiveCustomers() + getActiveOfficers()}
                </h3>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-[#E6E8FA] flex items-center justify-center">
                <ShieldCheck className="text-blue-500" size={28} />
              </div>
            </div> 

          </div>

        </div>

      </div>*/}

    </div>
  );
};

export default Dashboard;