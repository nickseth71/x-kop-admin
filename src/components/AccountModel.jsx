import React, { useEffect, useRef } from "react";

const AccountModel = ({ userData, onClose, onEdit, onLogout }) => {
  const modalRef = useRef();
  console.log("AccountModel Rendered");

  useEffect(() => {
    // Add event listener to detect clicks outside the modal
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      // Clean up event listener on component unmount
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onClose]);

  // const handleSignOut = () =>{

  //     console.log("Signed-out successfully")
  // }

  return (
    <div className="modal">
      {/* {console.log(userData)} */}
      {/* <div
        ref={modalRef}
        className="modal-content bg-[#F3EADB] text-[#862A0D] w-80 py-5 px-5 text-end rounded-md fixed right-2 mt-2 shadow-md z-20"
      > */}
      <div
  ref={modalRef}
  className="bg-[#F8F9FF] text-[#20274D] w-80 py-5 px-5 rounded-xl border border-[#E3E6F7] shadow-2xl"
  style={{
    position: "fixed",
    top: "90px",
    right: "20px",
    zIndex: 99999,
    border: "2px solid red",
  }}
>
        {/* <span className="close" onClick={onClose}>&times;</span> */}
        {userData && (
          <>
            <img
              className="w-24 h-24 rounded-full bg-slate-300 mx-auto text-center mb-5"
              src={userData.avatar}
              alt="User Image"
            />
            <p className="text-center text-xl font-medium p-2 rounded-t-lg">
              {userData.name}
            </p>
            <p className="text-center pb-2">{userData.mobile}</p>
            <p className="text-center">{userData?.email}</p>
            <div className="flex">
              <button
                className="bg-[#9EA5D3] hover:bg-[#848ED0] text-base w-56 h-34 border rounded-s-full py-2 px-4 font-semibold text-gray-100 mt-5"
                onClick={onEdit}
              >
                Edit Profile
              </button>
              <button
                className="bg-[#EF4444] hover:bg-[#DC2626] transition-all duration-300 text-white text-base w-56 border rounded-e-full py-2 px-4 font-semibold mt-5"
                onClick={onLogout}
              >
                Logout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AccountModel;
