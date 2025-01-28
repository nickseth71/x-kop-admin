import React, { useState, useEffect } from "react";
import { Outlet, useNavigate, Navigate, useLocation } from "react-router-dom";
import { FaRegCircleUser } from "react-icons/fa6";
import { MdOutlineNotificationsActive } from "react-icons/md";
import { ToastContainer } from "react-toastify";
import AccountModel from "../components/AccountModel.jsx";
import EditProfileModel from "../components/EditProfileModel.jsx";
import { useAuth } from "../shared/AuthProvider.jsx";

function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [goto, setGoto] = useState({ type: "dashboard", label: "Dashboard" });

  const { user, isAuthenticated, logout, setUser } = useAuth();
  const [showAccountModal, setShowAccountModal] = useState(false);
  const [showEditProfileModal, setShowEditProfileModal] = useState(false);
  const [notificationCount, setNotificationCount] = useState(3);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    switch (location.pathname) {
      case "/":
        setGoto({ type: "dashboard", label: "Dashboard" });
        break;
      case "/user-consultant":
        setGoto({ type: "user-consultant", label: "Consultant Type" });
        break;
      case "/user-list":
        setGoto({ type: "user-list", label: "User List" });
        break;
      case "/officer-absences":
        setGoto({ type: "officer-absences", label: "Officer Absense" });
        break;
      case "/settings":
        setGoto({ type: "settings", label: "Settings" });
        break;
      default:
        setGoto({ type: "dashboard", label: "Dashboard" });
    }
  }, [location.pathname]);

  const handleProfileClick = () => {
    setShowAccountModal((prev) => !prev);
    setShowNotifications(false)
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
  const handleGoto = (type) => {
    switch (type) {
      case "dashboard":
        setGoto({ type: "dashboard", label: "Dashboard" });
        navigate("/");
        break;
      case "user-consultant":
        setGoto({ type: "user-consultant", label: "Consultant Type" });
        navigate("/user-consultant");
        break;
      case "user-list":
        setGoto({ type: "user-list", label: "User List" });
        navigate("/user-list");
        break;
      case "officer-absences":
        setGoto({ type: "officer-absences", label: "Officer Absences" });
        navigate("/officer-absences");
        break;
      case "settings":
        setGoto({ type: "settings", label: "Settings" });
        navigate("/settings");
        break;
      default:
        navigate("/");
    }
  };

  if (isAuthenticated === "pending") {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-75">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 border-4 border-blue-500 border-solid rounded-full animate-spin border-t-transparent"></div>
          <span className="text-white text-xl">Loading...</span>
        </div>
      </div>
    );
  }

  if (isAuthenticated === "login") {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex">
      <div className="w-[20%] bg-red-900 h-auto pb-10">
        <div className="w-full h-[70px] flex justify-center items-center">
          <h2 className="text-white text-[24px] font-bold">LOGO</h2>
        </div>
        <ul className="w-full text-white">
          <li
            onClick={() => handleGoto("dashboard")}
            className={`${
              goto.type === "dashboard" ? "bg-red-600" : ""
            } cursor-pointer mx-10 text-center py-3 rounded-md`}
          >
            Dashboard
          </li>
          <li
            onClick={() => handleGoto("user-consultant")}
            className={`${
              goto.type === "user-consultant" ? "bg-red-600" : ""
            } cursor-pointer mx-10 text-center py-3 rounded-md`}
          >
            Add Consultant Type
          </li>
          <li
            onClick={() => handleGoto("user-list")}
            className={`${
              goto.type === "user-list" ? "bg-red-600" : ""
            } cursor-pointer mx-10 text-center py-3 rounded-md`}
          >
            User List
          </li>
          <li
            onClick={() => handleGoto("officer-absences")}
            className={`${
              goto.type === "officer-absences" ? "bg-red-600" : ""
            } cursor-pointer mx-10 text-center py-3 rounded-md`}
          >
            Officer Absences
          </li>
          <li
            onClick={() => handleGoto("settings")}
            className={`${
              goto.type === "settings" ? "bg-red-600" : ""
            } cursor-pointer mx-10 text-center py-3 rounded-md`}
          >
            settings
          </li>
        </ul>
      </div>
      <div className="w-[80%] h-auto">
        <div className="w-full h-[50px] flex justify-between items-center px-2">
          {/* Left Section */}
          <div className="text-center mx-2 my-1 cursor-pointer flex gap-5 bg-red-900 px-10 py-1 rounded-2xl w-full">
            <h1 className="text-white pt-1">{goto.label}</h1>
          </div>

          {/* Right Section */}
          <div className="text-center mx-2 my-1 flex gap-5 bg-red-900 px-10 py-1 rounded-2xl">
            {/* Notification Icon */}
            <div className="relative">
              <p
                className="bg-slate-200 p-1 m-1 rounded-full hover:bg-red-400 cursor-pointer"
                onClick={handleNotificationClick}
              >
                <MdOutlineNotificationsActive className="text-[18px]  text-red-600 hover:text-red-900" />
              </p>
              {notificationCount > 0 && (
                <span className="absolute top-[-8px] right-[-4px] bg-red-600 text-white text-xs rounded-full px-1.5 py-0.4">
                  {notificationCount}
                </span>
              )}
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-50">
                  <div className="py-1">
                    <div className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      Notification 1
                    </div>
                    <div className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      Notification 2
                    </div>
                    <div className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      Notification 3
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Profile Icon */}
            <p
              onClick={handleProfileClick}
              className="bg-slate-200 p-1 m-1 rounded-full hover:bg-red-400 cursor-pointer"
            >
              <FaRegCircleUser className="text-[18px] text-red-600 hover:text-red-900" />
            </p>
          </div>
        </div>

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

        <Outlet />
      </div>
      <ToastContainer />
    </div>
  );
}

export default Layout;