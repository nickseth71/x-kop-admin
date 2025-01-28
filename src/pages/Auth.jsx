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
  const [otpTimer, setOtpTimer] = useState(30);
  const navigate = useNavigate();

  const notify = (message, type) => {
    toast[type](message, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: false,
      draggable: true,
      theme: "colored",
    });
  };

  const isValidMobile = /^[6-9]\d{9}$/.test(mobile);

  const makeApiCall = async (url, data, successMessage) => {
    setIsLoading(true);
    try {
      const res = await axios.post(`${Base_URI}${url}`, data);
      notify(successMessage, "success");
      return res.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || error.message || "Something went wrong!";
      notify(errorMessage, "error");
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmitPhone = async () => {
    if (!isValidMobile) {
      notify("Please enter a valid mobile number!", "error");
      return;
    }

    try {
      const res = await makeApiCall("/api/v1/users/signin", { mobile, role: "admin" }, "OTP sent successfully!");
      if (res.data.isOTP) {
        setShowOtp(true);
        setOtpTimer(30);
      }
    } catch (error) {
      console.error("Failed to send OTP:", error);
    }
  };

  const handleSubmitOTP = async () => {
    if (otp.length !== 4) {
      notify("Please enter a valid 4-digit OTP!", "error");
      return;
    }

    try {
      const res = await makeApiCall("/api/v1/users/verify", { mobile, otp }, "Login successful!");
      localStorage.setItem(
        "Authorized_data",
        JSON.stringify({
          accessToken: res.data.accessToken,
          refreshToken: res.data.refreshToken,
        })
      );
      fetchUserData();
    } catch (error) {
      console.error("Failed to verify OTP:", error);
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

  useEffect(() => {
    let interval;
    if (showOtp && otpTimer > 0) {
      interval = setInterval(() => {
        setOtpTimer((prev) => (prev <= 1 ? 0 : prev - 1));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [showOtp, otpTimer]);

  const handleResendOtp = async () => {
    if (otpTimer === 0) {
      setIsLoading(true);
      try {
        await handleSubmitPhone();
      } finally {
        setIsLoading(false);
      }
    } else {
      notify("Please wait for the timer to finish!", "error");
    }
  };

  const handleOtpChange = (otp) => {
    const numericOtp = otp.replace(/\D/g, "");
    if (numericOtp.length <= 4) {
      setOtp(numericOtp);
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
              onChange={handleOtpChange}
              numInputs={4}
              inputType="tel"
              renderSeparator={<span>-</span>}
              renderInput={(props) => <input {...props} />}
              shouldAutoFocus
            />
          </div>
          <div className="flex justify-center mt-3">
            <p className="text-white">
              Resend OTP in: <span className="font-bold">{otpTimer}s</span>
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
          <div className="flex justify-center mt-3">
            <button
              className="text-blue-400 underline"
              onClick={() => setShowOtp(false)}
              disabled={isLoading}
            >
              Back to Mobile Input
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
              placeholder="Enter your 10-digit mobile number"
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