// import React, { useState, useEffect } from "react";
// import { Outlet, useNavigate, Navigate, useLocation } from "react-router-dom";
// import { FaRegCircleUser } from "react-icons/fa6";
// import { MdOutlineNotificationsActive } from "react-icons/md";
// import { ToastContainer } from "react-toastify";
// import AccountModel from "../components/AccountModel.jsx";
// import EditProfileModel from "../components/EditProfileModel.jsx";
// import { useAuth } from "../shared/AuthProvider.jsx";

// function Layout() {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [goto, setGoto] = useState({ type: "dashboard", label: "Dashboard" });

//   const { user, isAuthenticated, logout, setUser } = useAuth();
//   const [showAccountModal, setShowAccountModal] = useState(false);
//   const [showEditProfileModal, setShowEditProfileModal] = useState(false);
//   const [notificationCount, setNotificationCount] = useState(3);
//   const [showNotifications, setShowNotifications] = useState(false);

//   useEffect(() => {
//     switch (location.pathname) {
//       case "/":
//         setGoto({ type: "dashboard", label: "Dashboard" });
//         break;
//       case "/user-consultant":
//         setGoto({ type: "user-consultant", label: "Consultant Type" });
//         break;
//       case "/user-list":
//         setGoto({ type: "user-list", label: "User List" });
//         break;
//       case "/officer-absences":
//         setGoto({ type: "officer-absences", label: "Officer Absense" });
//         break;
//       case "/settings":
//         setGoto({ type: "settings", label: "Settings" });
//         break;
//       default:
//         setGoto({ type: "dashboard", label: "Dashboard" });
//     }
//   }, [location.pathname]);

//   const handleProfileClick = () => {
//     setShowAccountModal((prev) => !prev);
//     setShowNotifications(false)
//   };

//   const handleCloseAccountModal = () => {
//     setShowAccountModal(false);
//   };

//   const handleOpenEditProfileModal = () => {
//     setShowEditProfileModal(true);
//   };

//   const handleCloseEditProfileModal = () => {
//     setShowEditProfileModal(false);
//   };

//   const handleSaveProfile = (updatedData) => {
//     setUser(updatedData);
//     setShowEditProfileModal(false);
//   };

//   const handleLogout = () => {
//     logout();
//     setShowAccountModal(false);
//   };

//   const handleNotificationClick = () => {
//     setShowNotifications((prev) => !prev);
//   };
//   const handleGoto = (type) => {
//     switch (type) {
//       case "dashboard":
//         setGoto({ type: "dashboard", label: "Dashboard" });
//         navigate("/");
//         break;
//       case "user-consultant":
//         setGoto({ type: "user-consultant", label: "Consultant Type" });
//         navigate("/user-consultant");
//         break;
//       case "user-list":
//         setGoto({ type: "user-list", label: "User List" });
//         navigate("/user-list");
//         break;
//       case "officer-absences":
//         setGoto({ type: "officer-absences", label: "Officer Absences" });
//         navigate("/officer-absences");
//         break;
//       case "settings":
//         setGoto({ type: "settings", label: "Settings" });
//         navigate("/settings");
//         break;
//       default:
//         navigate("/");
//     }
//   };

//   if (isAuthenticated === "pending") {
//     return (
//       <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-75">
//         <div className="flex items-center space-x-2">
//           <div className="w-8 h-8 border-4 border-blue-500 border-solid rounded-full animate-spin border-t-transparent"></div>
//           <span className="text-white text-xl">Loading...</span>
//         </div>
//       </div>
//     );
//   }

//   if (isAuthenticated === "login") {
//     return <Navigate to="/login" replace />;
//   }

//   return (
//     <div className="flex">
//       <div className="w-[20%] bg-red-900 h-auto pb-10">
//         <div className="w-full h-[70px] flex justify-center items-center">
//           <h2 className="text-white text-[24px] font-bold">LOGO</h2>
//         </div>
//         <ul className="w-full text-white">
//           <li
//             onClick={() => handleGoto("dashboard")}
//             className={`${
//               goto.type === "dashboard" ? "bg-red-600" : ""
//             } cursor-pointer mx-10 text-center py-3 rounded-md`}
//           >
//             Dashboard
//           </li>
//           <li
//             onClick={() => handleGoto("user-consultant")}
//             className={`${
//               goto.type === "user-consultant" ? "bg-red-600" : ""
//             } cursor-pointer mx-10 text-center py-3 rounded-md`}
//           >
//             Add Consultant Type
//           </li>
//           <li
//             onClick={() => handleGoto("user-list")}
//             className={`${
//               goto.type === "user-list" ? "bg-red-600" : ""
//             } cursor-pointer mx-10 text-center py-3 rounded-md`}
//           >
//             User List
//           </li>
//           <li
//             onClick={() => handleGoto("officer-absences")}
//             className={`${
//               goto.type === "officer-absences" ? "bg-red-600" : ""
//             } cursor-pointer mx-10 text-center py-3 rounded-md`}
//           >
//             Officer Absences
//           </li>
//           <li
//             onClick={() => handleGoto("settings")}
//             className={`${
//               goto.type === "settings" ? "bg-red-600" : ""
//             } cursor-pointer mx-10 text-center py-3 rounded-md`}
//           >
//             settings
//           </li>
//         </ul>
//       </div>
//       <div className="w-[80%] h-auto">
//         <div className="w-full h-[50px] flex justify-between items-center px-2">
//           {/* Left Section */}
//           <div className="text-center mx-2 my-1 cursor-pointer flex gap-5 bg-red-900 px-10 py-1 rounded-2xl w-full">
//             <h1 className="text-white pt-1">{goto.label}</h1>
//           </div>

//           {/* Right Section */}
//           <div className="text-center mx-2 my-1 flex gap-5 bg-red-900 px-10 py-1 rounded-2xl">
//             {/* Notification Icon */}
//             <div className="relative">
//               <p
//                 className="bg-slate-200 p-1 m-1 rounded-full hover:bg-red-400 cursor-pointer"
//                 onClick={handleNotificationClick}
//               >
//                 <MdOutlineNotificationsActive className="text-[18px]  text-red-600 hover:text-red-900" />
//               </p>
//               {notificationCount > 0 && (
//                 <span className="absolute top-[-8px] right-[-4px] bg-red-600 text-white text-xs rounded-full px-1.5 py-0.4">
//                   {notificationCount}
//                 </span>
//               )}
//               {showNotifications && (
//                 <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-50">
//                   <div className="py-1">
//                     <div className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
//                       Notification 1
//                     </div>
//                     <div className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
//                       Notification 2
//                     </div>
//                     <div className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
//                       Notification 3
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </div>

//             {/* Profile Icon */}
//             <p
//               onClick={handleProfileClick}
//               className="bg-slate-200 p-1 m-1 rounded-full hover:bg-red-400 cursor-pointer"
//             >
//               <FaRegCircleUser className="text-[18px] text-red-600 hover:text-red-900" />
//             </p>
//           </div>
//         </div>

//         {showAccountModal && (
//           <div className="modal-wrapper">
//             <div className="modal-container">
//               <AccountModel
//                 userData={user}
//                 onClose={handleCloseAccountModal}
//                 onEdit={handleOpenEditProfileModal}
//                 onLogout={handleLogout}
//               />
//             </div>
//           </div>
//         )}

//         {showEditProfileModal && (
//           <div className="modal-wrapper">
//             <div className="modal-container">
//               <EditProfileModel
//                 userData={user}
//                 onClose={handleCloseEditProfileModal}
//                 onSave={handleSaveProfile}
//               />
//             </div>
//           </div>
//         )}

//         <Outlet />
//       </div>
//       <ToastContainer />
//     </div>
//   );
// }

// export default Layout;



// New COde

import React, { useState, useEffect, useRef } from "react";
import {
  Outlet,
  useNavigate,
  Navigate,
  useLocation,
} from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  BriefcaseBusiness,
  ShieldAlert,
  Settings,
  Bell,
  CircleUserRound,
} from "lucide-react";

import { ToastContainer } from "react-toastify";

import logo from "../assets/ic_launcher.png";

import AccountModel from "../components/AccountModel.jsx";
import EditProfileModel from "../components/EditProfileModel.jsx";
import { useAuth } from "../shared/AuthProvider.jsx";

function Layout() {
  const navigate = useNavigate();
  const location = useLocation();

  const [goto, setGoto] = useState({
    type: "dashboard",
    label: "Dashboard",
  });

  const { user, isAuthenticated, logout, setUser } = useAuth();

  const [showAccountModal, setShowAccountModal] = useState(false);
  const [showEditProfileModal, setShowEditProfileModal] = useState(false);

  const [notificationCount, setNotificationCount] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef(null);

  useEffect(() => {
    switch (location.pathname) {
      case "/":
        setGoto({
          type: "dashboard",
          label: "Dashboard",
        });
        break;

      case "/user-consultant":
        setGoto({
          type: "user-consultant",
          label: "Consultant Types",
        });
        break;

      case "/user-list":
        setGoto({
          type: "user-list",
          label: "Users",
        });
        break;

      case "/officer-absences":
        setGoto({
          type: "officer-absences",
          label: "Officer Absences",
        });
        break;

      case "/settings":
        setGoto({
          type: "settings",
          label: "Settings",
        });
        break;

      default:
        setGoto({
          type: "dashboard",
          label: "Dashboard",
        });
    }
  }, [location.pathname]);

  // const handleProfileClick = () => {
  //   setShowAccountModal((prev) => !prev);
  //   setShowNotifications(false);
  // };
  const handleProfileClick = () => {
  setShowAccountModal((prev) => {
    console.log("New value:", !prev);
    return !prev;
  });

  setShowNotifications(false);
};

  const handleCloseAccountModal = () => {
    setShowAccountModal(false);
  };

  const handleOpenEditProfileModal = () => {
    setShowEditProfileModal(true);
  };

  const handleCloseEditProfileModal = () => {
    setShowEditProfileModal(false);
  };

  const handleSaveProfile = (updatedData) => {
    setUser(updatedData);
    setShowEditProfileModal(false);
  };

  const handleLogout = () => {
    logout();
    setShowAccountModal(false);
  };

  const handleNotificationClick = () => {
    setShowNotifications((prev) => !prev);
  };
  useEffect(() => {
  const handleClickOutside = (event) => {
    if (
      notificationRef.current &&
      !notificationRef.current.contains(event.target)
    ) {
      setShowNotifications(false);
    }
  };

  document.addEventListener("mousedown", handleClickOutside);

  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, []);

  const handleGoto = (type) => {
    switch (type) {
      case "dashboard":
        setGoto({
          type: "dashboard",
          label: "Dashboard",
        });
        navigate("/");
        break;

      case "user-consultant":
        setGoto({
          type: "user-consultant",
          label: "Consultant Types",
        });
        navigate("/user-consultant");
        break;

      case "user-list":
        setGoto({
          type: "user-list",
          label: "Users",
        });
        navigate("/user-list");
        break;

      case "officer-absences":
        setGoto({
          type: "officer-absences",
          label: "Officer Absences",
        });
        navigate("/officer-absences");
        break;

      case "settings":
        setGoto({
          type: "settings",
          label: "Settings",
        });
        navigate("/settings");
        break;

      default:
        navigate("/");
    }
  };

  if (isAuthenticated === "pending") {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-[#EEF0FF]">
        <div className="h-12 w-12 rounded-full border-4 border-[#9EA5D3] border-t-transparent animate-spin"></div>
      </div>
    );
  }

  if (isAuthenticated === "login") {
    return <Navigate to="/login" replace />;
  }
    return (
    <>
      <div className="min-h-screen bg-[#EEF0FF] flex">

        {/* ================= SIDEBAR ================= */}

        <aside className=" w-[270px] min-w-[270px] max-w-[270px] h-screen bg-[black] flex-shrink-0 px-6 py-8 flex flex-col shadow-xl">

          {/* Logo */}

          <div className="flex justify-center mb-12">

            <img
              src={logo}
              alt="Logo"
              className="w-28 h-28 object-contain"
            />

          </div>

          {/* Menu */}

          <div className="space-y-4">

            <button
              onClick={() => handleGoto("dashboard")}
              className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300

              ${
                goto.type === "dashboard"
                  ? "bg-white shadow-lg text-[black]"
                  : "text-white hover:bg-white/20"
              }`}
            >
              <LayoutDashboard size={22} />

              <span className="font-medium">
                Dashboard
              </span>

            </button>

            <button
              onClick={() => handleGoto("user-consultant")}
              className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300

              ${
                goto.type === "user-consultant"
                  ? "bg-white shadow-lg text-[black]"
                  : "text-white hover:bg-white/20"
              }`}
            >
              <BriefcaseBusiness size={22} />

              <span className="font-medium">
                Consultant Types
              </span>

            </button>

            <button
              onClick={() => handleGoto("user-list")}
              className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300

              ${
                goto.type === "user-list"
                  ? "bg-white shadow-lg text-[black]"
                  : "text-white hover:bg-white/20"
              }`}
            >
              <Users size={22} />

              <span className="font-medium">
                Users
              </span>

            </button>

            <button
              onClick={() => handleGoto("officer-absences")}
              className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300

              ${
                goto.type === "officer-absences"
                  ? "bg-white shadow-lg text-[black]"
                  : "text-white hover:bg-white/20"
              }`}
            >
              <ShieldAlert size={22} />

              <span className="font-medium">
                Officer Absences
              </span>

            </button>

            <button
              onClick={() => handleGoto("settings")}
              className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300

              ${
                goto.type === "settings"
                  ? "bg-white shadow-lg text-[black]"
                  : "text-white hover:bg-white/20"
              }`}
            >
              <Settings size={22} />

              <span className="font-medium">
                Settings
              </span>

            </button>

          </div>

        </aside>

        {/* ================= MAIN CONTENT ================= */}

        {/* <main className="flex-1 p-8"> */}
        {/* <main className="flex-1 min-w-0 overflow-hidden p-8"> */}
        <main className="flex-1 min-w-0 h-screen overflow-hidden p-8 flex flex-col">

          {/* Top Navbar */}

          <div className="bg-white rounded-[30px] shadow-lg px-8 py-6 flex justify-between items-center">

            <div>

              <h1 className="text-3xl font-bold text-[#20274D]">
                Welcome Back 👋
              </h1>

              <p className="text-[#7E83A3] mt-1">
                {goto.label}
              </p>

            </div>

            <div className="flex items-center gap-6">

              {/* Notifications */}

              <div className="relative" ref={notificationRef}>

                <button
                  onClick={handleNotificationClick}
                  className="w-12 h-12 rounded-full bg-[#EEF0FF] flex justify-center items-center hover:scale-105 transition"
                >
                  <Bell className="text-[#6D75B4]" />
                </button>

                {/* {notificationCount > 0 && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-600 text-white text-xs flex justify-center items-center">
                    {notificationCount}
                  </div>
                )} */}
                {notificationCount > 0 && (
                  <span className="absolute top-1 right-1 h-3 w-3 rounded-full bg-red-500 border-2 border-white"></span>
                  )}

                {showNotifications && (
                  <div className="absolute right-0 mt-3 w-72 bg-white rounded-2xl shadow-xl overflow-hidden z-50">

                    <div className="px-5 py-4 border-b font-semibold text-[#20274D]">
                      Notifications
                    </div>

                    {/* <div className="px-5 py-4 hover:bg-[#EEF0FF] cursor-pointer">
                      User Registered
                    </div>

                    <div className="px-5 py-4 hover:bg-[#EEF0FF] cursor-pointer">
                      New Officer Added
                    </div>

                    <div className="px-5 py-4 hover:bg-[#EEF0FF] cursor-pointer">
                      Consultant Updated
                    </div> */}

                  </div>
                )}

              </div>

              {/* Profile */}

              <button
  onClick={handleProfileClick}
  className="w-12 h-12 rounded-full bg-[#EEF0FF] flex justify-center items-center overflow-hidden hover:scale-105 transition"
>
  {user?.avatar ? (
    <img
      src={user.avatar}
      alt="Profile"
      className="w-full h-full object-cover rounded-full"
    />
  ) : (
    <CircleUserRound className="text-[#6D75B4]" />
  )}
</button>

            </div>

          </div>

          {/* Page Content */}

          {/* <div className="mt-8">           
             <Outlet />
          </div> */}
          <div className="flex-1 mt-8 overflow-hidden">
  <Outlet />
</div>
        </main>
      </div>

      {/* ================= ACCOUNT MODAL ================= */}

      {showAccountModal && (
        <div className="modal-wrapper">
          <div className="modal-container">
            <AccountModel
              userData={user}
              onClose={handleCloseAccountModal}
              onEdit={handleOpenEditProfileModal}
              onLogout={handleLogout}
            />
          </div>
        </div>
      )}

      {/* ================= EDIT PROFILE MODAL ================= */}

      {showEditProfileModal && (
        <div className="modal-wrapper">
          <div className="modal-container">
            <EditProfileModel
              userData={user}
              onClose={handleCloseEditProfileModal}
              onSave={handleSaveProfile}
            />
          </div>
        </div>
      )}

      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="colored"
      />
    </>
  );
}

export default Layout;
