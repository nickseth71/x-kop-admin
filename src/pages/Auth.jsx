import React, { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import { Base_URI } from "./../constant.js";
import OtpInput from "react-otp-input";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { getCurrentUser } from "./../api.js";
import "react-toastify/dist/ReactToastify.css";

function AuthPage() {
  const [mobile, setMobile] = useState("");
  const [showOtp, setShowOtp] = useState(false);
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [otpTimer, setOtpTimer] = useState(30); // Timer for OTP expiry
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

  const isValidMobile = /^[6-9]\d{9}$/.test(mobile);

  const handleSubmitPhone = async () => {
    if (!isValidMobile) {
      notify("Please enter a valid mobile number!", "error");
      return;
    }

    setIsLoading(true);
    try {
      const res = await axios.post(`${Base_URI}/api/v1/users/signin`, {
        mobile,
        role: "admin",
      });
      if (res.data.data.isOTP) {
        setShowOtp(true);
        setOtpTimer(30); // Reset the OTP timer
        startOtpTimer();
        notify("OTP sent successfully!", "success");
      }
    } catch (error) {
      notify(error.response?.statusText || "Something went wrong!", "error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmitOTP = async () => {
    if (otp.length !== 4) {
      notify("Please enter a valid OTP!", "error");
      return;
    }

    setIsLoading(true);
    try {
      const res = await axios.post(`${Base_URI}/api/v1/users/verify`, {
        mobile,
        otp,
      });
      localStorage.setItem(
        "Authorized_data",
        JSON.stringify({
          accessToken: res.data.data.accessToken,
          refreshToken: res.data.data.refreshToken,
        })
      );
      notify("Login successful!", "success");
      fetchUserData();
    } catch (error) {
      notify(error.response?.data?.message || "OTP verification failed!", "error");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchUserData = async () => {
    try {
      const authData = JSON.parse(localStorage.getItem("Authorized_data"));
      if (authData) {
        const res = await getCurrentUser(authData);
        if (res.data.data.user.userRole.IsActive) {
          navigate("/");
        }
      }
    } catch (error) {
      console.error("Failed to fetch user data:", error);
    }
  };

  useEffect(() => {
    (async () => {
      try {
        const authData = localStorage.getItem("Authorized_data");
        if (authData) {
          const res = await getCurrentUser(authData);
          if (res.data.data.user.userRole.IsActive) {
            navigate("/");
          }
        }
      } catch (error) {
        console.error(error.response);
      }
    })();
  }, []);

  const startOtpTimer = () => {
    const interval = setInterval(() => {
      setOtpTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleResendOtp = () => {
    if (otpTimer === 0) {
      handleSubmitPhone();
    } else {
      notify("Please wait for the timer to finish!", "error");
    }
  };

  return (
    <div className="flex justify-center items-center h-[80vh]">
      {showOtp ? (
        <div className="w-1/4 bg-slate-900 rounded-2xl py-5">
          <div className="flex justify-center py-5">
            <h1 className="text-white font-bold text-[24px]">Admin OTP</h1>
          </div>
          <div className="flex justify-center">
            <OtpInput
              value={otp}
              onChange={setOtp}
              numInputs={4}
              inputType="tel"
              renderSeparator={<span>-</span>}
              renderInput={(props) => <input {...props} />}
              shouldAutoFocus
            />
          </div>
          <div className="flex justify-center mt-3">
            <p className="text-white">
              Resend OTP in:{" "}
              <span className="font-bold">{otpTimer}s</span>
            </p>
          </div>
          <div className="flex justify-center mt-5">
            <button
              className={`bg-red-700 text-white px-10 py-3 rounded-2xl font-bold hover:bg-red-900 ${
                isLoading ? "opacity-50 cursor-not-allowed" : ""
              }`}
              onClick={handleSubmitOTP}
              disabled={isLoading}
            >
              Submit OTP
            </button>
          </div>
          <div className="flex justify-center mt-3">
            <button
              className="text-blue-400 underline"
              onClick={handleResendOtp}
              disabled={otpTimer > 0 || isLoading}
            >
              Resend OTP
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
              onChange={(e) => {
                const formatted = e.target.value.replace(/\D/g, "");
                if (formatted.length <= 10) setMobile(formatted);
              }}
              placeholder="Enter your phone"
              className="rounded-2xl px-4 leading-10 w-[100%] mx-10"
            />
          </div>
          <div className="flex justify-center mt-5">
            <button
              className={`bg-red-700 text-white px-10 py-3 rounded-2xl font-bold hover:bg-red-900 ${
                isLoading ? "opacity-50 cursor-not-allowed" : ""
              }`}
              onClick={handleSubmitPhone}
              disabled={isLoading}
            >
              Send OTP
            </button>
          </div>
        </div>
      )}

      <ToastContainer />
    </div>
  );
}

export default AuthPage;
