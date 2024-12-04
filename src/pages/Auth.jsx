import React, { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import { Base_URI } from "./../constant.js";
import OtpInput from "react-otp-input";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { getCurrentUser } from "./../api.js";

function AuthPage() {
  const [mobile, setMobile] = useState("");
  const [showOtp, setShowOtp] = useState(false);
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();

  const notify = (message, type) => {
    if (type === "success") {
      toast.success(message, {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: true,
        theme: "colored",
      });
    } else {
      toast.error(message, {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: true,
        theme: "colored",
      });
    }
  };

  const handleSubmitPhone = async () => {
    if (mobile.length < 10 || mobile.length > 10) {
      notify("Please Enter Valid Mobile!", "error");
      return;
    }

    try {
      const res = await axios({
        method: "post",
        url: `${Base_URI}/api/v1/users/signin`,
        data: {
          mobile,
          role:"admin"

        },
      });
      if (res.data.data.isOTP) {
        setShowOtp(true);
      }
    } catch (error) {
      setShowOtp(false);
      notify(error.response.statusText, "error");
    }
  };

  const handleSubmitOTP = async () => {
    if (otp.length !== 4) {
      notify("Please Enter Valid OTP!", "error");
      return;
    }

    try {
      const res = await axios({
        method: "post",
        url: `${Base_URI}/api/v1/users/verify`,
        data: {
          mobile,
          otp,
        },
      });

      setMobile("");
      let auth_data = {
        accessToken: res.data.data.accessToken,
        refreshToken: res.data.data.refreshToken,
      };

      localStorage.setItem("Authorized_data", JSON.stringify(auth_data));
     window.location.reload();
    } catch (error) {
      setShowOtp(false);
      notify(error.response.data.message, "error");
    }
  };

  useEffect(() => {
    (async () => {
      try {
        let Auth_data = localStorage.getItem("Authorized_data");
        if (Auth_data != undefined) {
          const res = await getCurrentUser(Auth_data);

          if (res.data.data.user.userRole.IsActive) {
            navigate("/");
          }
        }
      } catch (error) {
        console.error(error.response);
      }
    })();
  }, []);

  return (
    <div className="flex justify-center items-center h-[80vh]">
      {showOtp ? (
        <div className="w-1/4 bg-slate-900 rounded-2xl py-5">
          <div className="flex justify-center py-5">
            <h1 className="text-white font-bold text-[24px]">Admin OTP</h1>
          </div>
          <div className="flex justify-center">
            {/* <input
            type="text"
            value={otp}
            onChange={(e)=>setOtp(e.target.value)}
            placeholder="Enter 4 digit OTP"
            className="rounded-2xl px-4 leading-10 w-[100%] mx-10"
          /> */}
            <OtpInput
              value={otp}
              onChange={setOtp}
              numInputs={4}
              inputType={"tel"}
              renderSeparator={<span>-</span>}
              renderInput={(props) => <input {...props} />}
            />
          </div>
          <div className="flex justify-center mt-5">
            <button
              className="bg-red-700 
          text-white px-10 py-3 rounded-2xl 
          font-bold hover:bg-red-900"
              onClick={() => handleSubmitOTP()}
            >
              Submit OTP
            </button>
          </div>
        </div>
      ) : (
        <div className="w-1/4 bg-slate-900 rounded-2xl py-5">
          <div className="flex justify-center py-5">
            <h1 className="text-white font-bold text-[24px]">Admin Login</h1>
          </div>
          <div className="flex justify-center">
            <input
              type="text"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="Enter you Phone"
              className="rounded-2xl px-4 leading-10 w-[100%] mx-10"
            />
          </div>
          <div className="flex justify-center mt-5">
            <button
              className="bg-red-700 
          text-white px-10 py-3 rounded-2xl 
          font-bold hover:bg-red-900"
              onClick={() => handleSubmitPhone()}
            >
              Send Otp
            </button>
          </div>
        </div>
      )}

      <ToastContainer />
    </div>
  );
}

export default AuthPage;
