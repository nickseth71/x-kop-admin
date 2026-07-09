// import React, { useState, useEffect } from "react";
// import { ToastContainer, toast } from "react-toastify";
// import { Base_URI } from "./../constant.js";
// import OtpInput from "react-otp-input";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { getCurrentUser } from "./../api.js";
// import "react-toastify/dist/ReactToastify.css";

// function AuthPage() {
//   const [mobile, setMobile] = useState("");
//   const [showOtp, setShowOtp] = useState(false);
//   const [otp, setOtp] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const [otpTimer, setOtpTimer] = useState(30);
//   const navigate = useNavigate();

//   const notify = (message, type) => {
//     toast[type](message, {
//       position: "top-right",
//       autoClose: 3000,
//       hideProgressBar: false,
//       closeOnClick: true,
//       pauseOnHover: false,
//       draggable: true,
//       theme: "colored",
//     });
//   };

//   const isValidMobile = /^[6-9]\d{9}$/.test(mobile);

//   const makeApiCall = async (url, data, successMessage) => {
//     setIsLoading(true);
//     try {
//       const res = await axios.post(`${Base_URI}${url}`, data);
//       notify(successMessage, "success");
//       return res.data;
//     } catch (error) {
//       const errorMessage =
//         error.response?.data?.message || error.message || "Something went wrong!";
//       notify(errorMessage, "error");
//       throw error;
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleSubmitPhone = async () => {
//     if (!isValidMobile) {
//       notify("Please enter a valid mobile number!", "error");
//       return;
//     }

//     try {
//       const res = await makeApiCall("/api/v1/users/signin", { mobile, role: "admin" }, "OTP sent successfully!");
//       if (res.data.isOTP) {
//         setShowOtp(true);
//         setOtpTimer(30);
//       }
//     } catch (error) {
//       console.error("Failed to send OTP:", error);
//     }
//   };

//   const handleSubmitOTP = async () => {
//     if (otp.length !== 4) {
//       notify("Please enter a valid 4-digit OTP!", "error");
//       return;
//     }

//     try {
//       const res = await makeApiCall("/api/v1/users/verify", { mobile, otp }, "Login successful!");
//       localStorage.setItem(
//         "Authorized_data",
//         JSON.stringify({
//           accessToken: res.data.accessToken,
//           refreshToken: res.data.refreshToken,
//         })
//       );
//       fetchUserData();
//     } catch (error) {
//       console.error("Failed to verify OTP:", error);
//     }
//   };

//   const fetchUserData = async () => {
//     try {
//       const authData = JSON.parse(localStorage.getItem("Authorized_data"));
//       if (authData) {
//         const res = await getCurrentUser(authData);
//         if (res.data.data.user.userRole.IsActive) {
//           navigate("/");
//         }
//       }
//     } catch (error) {
//       console.error("Failed to fetch user data:", error);
//     }
//   };

//   useEffect(() => {
//     (async () => {
//       try {
//         const authData = localStorage.getItem("Authorized_data");
//         if (authData) {
//           const res = await getCurrentUser(authData);
//           if (res.data.data.user.userRole.IsActive) {
//             navigate("/");
//           }
//         }
//       } catch (error) {
//         console.error(error.response);
//       }
//     })();
//   }, []);

//   useEffect(() => {
//     let interval;
//     if (showOtp && otpTimer > 0) {
//       interval = setInterval(() => {
//         setOtpTimer((prev) => (prev <= 1 ? 0 : prev - 1));
//       }, 1000);
//     }
//     return () => clearInterval(interval);
//   }, [showOtp, otpTimer]);

//   const handleResendOtp = async () => {
//     if (otpTimer === 0) {
//       setIsLoading(true);
//       try {
//         await handleSubmitPhone();
//       } finally {
//         setIsLoading(false);
//       }
//     } else {
//       notify("Please wait for the timer to finish!", "error");
//     }
//   };

//   const handleOtpChange = (otp) => {
//     const numericOtp = otp.replace(/\D/g, "");
//     if (numericOtp.length <= 4) {
//       setOtp(numericOtp);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-[#EEF0FF] relative overflow-hidden">
//       <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-[#D7DAF4] opacity-60 blur-3xl"></div>
//       <div className="absolute -bottom-52 -right-52 w-[550px] h-[550px] rounded-full bg-[#D7DAF4] opacity-50 blur-3xl"></div>
//       {showOtp ? (
//         <div className="relative w-full max-w-xl bg-white rounded-[36px] shadow-2xl px-14 py-12">
//           <div className="flex justify-center">
//     <div className="w-24 h-24 rounded-full bg-[#ECEEFF] flex items-center justify-center shadow-inner">

//       <svg
//         xmlns="http://www.w3.org/2000/svg"
//         className="w-12 h-12 text-[#7E86B8]"
//         fill="none"
//         viewBox="0 0 24 24"
//         stroke="currentColor"
//       >
//         <path
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           strokeWidth={1.8}
//           d="M5.121 17.804A9.953 9.953 0 0112 15c2.4 0 4.606.845 6.379 2.256M15 11a3 3 0 11-6 0 3 3 0 016 0z"
//         />
//       </svg>

//     </div>
//   </div>

//   <h1 className="text-center mt-6 text-5xl font-bold text-[#1E2447]">
//     Admin Login
//   </h1>

//   <p className="text-center text-[#6F7393] mt-3 text-lg">
//     Enter your mobile number to receive OTP
//   </p>

//   {/* Input */}

//   <div className="mt-10 relative">

//     <input
//       type="text"
//       value={mobile}
//       onChange={(e) => {
//         const formatted = e.target.value.replace(/\D/g, "");
//         if (formatted.length <= 10) setMobile(formatted);
//       }}
//       placeholder="Enter your 10-digit mobile number"
//       className="w-full h-16 rounded-2xl border border-[#D7DAF4] pl-6 pr-5 text-lg outline-none focus:ring-2 focus:ring-[#9EA5D3]"
//     />

//   </div>

//   {/* Button */}

//   <button
//     onClick={handleSubmitPhone}
//     disabled={isLoading}
//     className="mt-8 w-full h-16 rounded-2xl bg-[#C92020] hover:bg-[#B41D1D] transition-all text-white text-xl font-semibold shadow-lg"
//   >
//     {isLoading ? "Sending..." : "Send OTP →"}
//   </button>

//   <div className="mt-8 flex justify-center items-center gap-2 text-[#7B7F99]">

//     <svg
//       xmlns="http://www.w3.org/2000/svg"
//       className="w-5 h-5"
//       fill="none"
//       viewBox="0 0 24 24"
//       stroke="currentColor"
//     >
//       <path
//         strokeLinecap="round"
//         strokeLinejoin="round"
//         strokeWidth={2}
//         d="M12 15v2m-6 4h12a2 2 0 002-2V9a2 2 0 00-2-2h-1V5a5 5 0 00-10 0v2H6a2 2 0 00-2 2v10a2 2 0 002 2z"
//       />
//     </svg>

//     <span>Your data is secure and encrypted</span>

//   </div>
//           {/*<div className="flex justify-center py-5">
//             <h1 className="text-white font-bold text-[24px]">Admin OTP</h1>
//           </div>
//           <div className="flex justify-center">
//             <OtpInput
//               value={otp}
//               onChange={handleOtpChange}
//               numInputs={4}
//               inputType="tel"
//               renderSeparator={<span>-</span>}
//               renderInput={(props) => <input {...props} />}
//               shouldAutoFocus
//             />
//           </div>
//           <div className="flex justify-center mt-3">
//             <p className="text-white">
//               Resend OTP in: <span className="font-bold">{otpTimer}s</span>
//             </p>
//           </div>
//           <div className="flex justify-center mt-5">
//             <button
//               className={`bg-red-700 text-white px-10 py-3 rounded-2xl font-bold hover:bg-red-900 ${
//                 isLoading ? "opacity-50 cursor-not-allowed" : ""
//               }`}
//               onClick={handleSubmitOTP}
//               disabled={isLoading}
//             >
//               Submit OTP
//             </button>
//           </div>
//           <div className="flex justify-center mt-3">
//             <button
//               className="text-blue-400 underline"
//               onClick={handleResendOtp}
//               disabled={otpTimer > 0 || isLoading}
//             >
//               Resend OTP
//             </button>
//           </div>
//           <div className="flex justify-center mt-3">
//             <button
//               className="text-blue-400 underline"
//               onClick={() => setShowOtp(false)}
//               disabled={isLoading}
//             >
//               Back to Mobile Input
//             </button>
//            </div> */}
//         </div>
//       ) : (
//         // <div className="w-1/4 bg-slate-900 rounded-2xl py-5">
//         <div className="w-full max-w-xl bg-white rounded-[36px] shadow-2xl px-14 py-12">
//           <div className="flex justify-center py-5">
//             <h1 className="text-white font-bold text-[24px]">Admin Login</h1>
//           </div>
//           <div className="flex justify-center">
//             <input
//               type="text"
//               value={mobile}
//               onChange={(e) => {
//                 const formatted = e.target.value.replace(/\D/g, "");
//                 if (formatted.length <= 10) setMobile(formatted);
//               }}
//               placeholder="Enter your 10-digit mobile number"
//               className="rounded-2xl px-4 leading-10 w-[100%] mx-10"
//             />
//           </div>
//           <div className="flex justify-center mt-5">
//             <button
//               className={`bg-red-700 text-white px-10 py-3 rounded-2xl font-bold hover:bg-red-900 ${
//                 isLoading ? "opacity-50 cursor-not-allowed" : ""
//               }`}
//               onClick={handleSubmitPhone}
//               disabled={isLoading}
//             >
//               Send OTP
//             </button>
//           </div>
//         </div>
//       )}

//       <ToastContainer />
//     </div>
//   );
// }

// export default AuthPage;
import React, { useState, useEffect } from "react";
import { useAuth } from "../shared/AuthProvider";
import { ToastContainer, toast } from "react-toastify";
import { Base_URI } from "./../constant.js";
import OtpInput from "react-otp-input";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { getCurrentUser } from "./../api.js";
import "react-toastify/dist/ReactToastify.css";
import logo from "../assets/ic_launcher.png";

import {
  ShieldCheck,
  LockKeyhole,
  Smartphone,
  UserCircle2,
} from "lucide-react";

function AuthPage() {
  const [mobile, setMobile] = useState("");
  
  const [showOtp, setShowOtp] = useState(false);
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [otpTimer, setOtpTimer] = useState(30);

  const navigate = useNavigate();
  const { setUser, setIsAuthenticated } = useAuth();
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
        error.response?.data?.message ||
        error.message ||
        "Something went wrong!";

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
      const res = await makeApiCall(
        "/api/v1/users/signin",
        {
          mobile,
          role: "admin",
        },
        "OTP sent successfully!"
      );

      if (res.data.isOTP) {
        setShowOtp(true);
        setOtpTimer(30);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmitOTP = async () => {
    if (otp.length !== 4) {
      notify("Please enter a valid 4-digit OTP!", "error");
      return;
    }

    try {
      const res = await makeApiCall(
        "/api/v1/users/verify",
        {
          mobile,
          otp,
        },
        "Login Successful!"
      );

      localStorage.setItem(
        "Authorized_data",
        JSON.stringify({
          accessToken: res.data.accessToken,
          refreshToken: res.data.refreshToken,
        })
      );

      fetchUserData();
    } catch (error) {
      console.error(error);
    }
  };

  // const fetchUserData = async () => {
  //   try {
  //     const authData = JSON.parse(localStorage.getItem("Authorized_data"));

  //     if (authData) {
  //       const res = await getCurrentUser(authData);

  //       if (res.data.data.user.userRole.IsActive) {
  //         navigate("/");
  //       }
  //     }
  //   } catch (error) {
  //     console.error(error);
  //   }
  // };
  const fetchUserData = async () => {
  try {
    const authData = JSON.parse(localStorage.getItem("Authorized_data"));

    if (!authData) return;

    const res = await getCurrentUser(authData);

    if (res.data.data.user.userRole.IsActive) {
      const loggedInUser = {
        ...res.data.data.user,
        ...authData,
      };

      // Update Auth Context immediately
      setUser(loggedInUser);
      setIsAuthenticated("done");

      navigate("/", { replace: true });
    }
  } catch (error) {
    console.error(error);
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
        console.error(error);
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
      notify("Please wait for timer to finish!", "error");
    }
  };

  const handleOtpChange = (value) => {
    const numeric = value.replace(/\D/g, "");

    if (numeric.length <= 4) {
      setOtp(numeric);
    }
  };
    return (
    <>
      <div className="min-h-screen bg-[#EEF0FF] flex items-center justify-center relative overflow-hidden px-6">

        {/* Background Blobs */}
        <div className="absolute -top-44 -left-44 w-[500px] h-[500px] rounded-full bg-[#D6DAF7] blur-3xl opacity-60"></div>

        <div className="absolute -bottom-52 -right-52 w-[600px] h-[600px] rounded-full bg-[#D6DAF7] blur-3xl opacity-60"></div>

        {/* Floating Icons */}

        <ShieldCheck
          size={140}
          className="absolute left-24 bottom-24 text-[#9EA5D3]/30"
        />

        <LockKeyhole
          size={120}
          className="absolute right-28 top-24 text-[#9EA5D3]/30"
        />

        {/* Card */}

        <div className="relative w-full max-w-xl bg-white rounded-[40px] shadow-2xl px-12 py-12">

          {showOtp ? (
            <>
              {/* Avatar */}

              <div className="flex justify-center">

                <div className="w-24 h-24 rounded-full bg-[#EEF0FF] flex justify-center items-center shadow-inner">

                  <ShieldCheck
                    size={42}
                    className="text-[#7B84C7]"
                  />

                </div>

              </div>

              <h1 className="text-center mt-6 text-4xl font-bold text-[#222B55]">
                Verify OTP
              </h1>

              <p className="text-center mt-2 text-[#7A7D98]">
                Enter the verification code sent to
              </p>

              <p className="text-center font-semibold text-[#222B55] mt-1">
                +91 {mobile}
              </p>

              <div className="flex justify-center mt-10">

                <OtpInput
                  value={otp}
                  onChange={handleOtpChange}
                  numInputs={4}
                  inputType="tel"
                  shouldAutoFocus
                  renderSeparator={<span className="w-3"></span>}
                  renderInput={(props) => (
                    <input
                      {...props}
                      style={{
                        width: "65px",
                        height: "65px",
                        borderRadius: "18px",
                        border: "1px solid #D7DAF4",
                        fontSize: "24px",
                        fontWeight: "700",
                        color: "#222B55",
                        outline: "none",
                        background: "#fff",
                      }}
                    />
                  )}
                />

              </div>

              <div className="text-center mt-6 text-[#666]">
                Resend OTP in{" "}
                <span className="font-bold text-[#7B84C7]">
                  {otpTimer}s
                </span>
              </div>

              <button
                onClick={handleSubmitOTP}
                disabled={isLoading}
                className="mt-8 w-full h-14 rounded-2xl bg-[#C62828] hover:bg-[#B71C1C] transition text-white text-lg font-semibold shadow-lg disabled:opacity-50"
              >
                {isLoading ? "Verifying..." : "Verify OTP"}
              </button>

              <button
                onClick={handleResendOtp}
                disabled={otpTimer > 0}
                className="mt-5 block mx-auto text-[#7B84C7] hover:text-[#5562B2] font-medium"
              >
                Resend OTP
              </button>

              <button
                onClick={() => setShowOtp(false)}
                className="mt-3 block mx-auto text-gray-500 hover:text-gray-700"
              >
                ← Change Mobile Number
              </button>
            </>
          ) : (
            <>
              {/* Avatar */}

              <div className="flex justify-center mb-2">
  <img
    src={logo}
    alt="X-KOP Logo"
    className="w-28 h-28 object-contain"
  />
</div>

              <h1 className="text-center mt-6 text-4xl font-bold text-[#222B55]">
                Admin Login
              </h1>

              <p className="text-center mt-3 text-[#7A7D98]">
                Sign in securely using your registered mobile number.
              </p>

              {/* Input */}

              <div className="mt-10 relative">

                <Smartphone
                  className="absolute left-5 top-4 text-[#8C91B6]"
                  size={22}
                />

                <input
                  type="text"
                  value={mobile}
                  onChange={(e) => {
                    const formatted = e.target.value.replace(/\D/g, "");

                    if (formatted.length <= 10)
                      setMobile(formatted);
                  }}
                  placeholder="Enter your 10-digit mobile number"
                  className="w-full h-14 rounded-2xl border border-[#D7DAF4] pl-14 pr-5 outline-none focus:ring-2 focus:ring-[#9EA5D3] transition"
                />

              </div>

              <button
                onClick={handleSubmitPhone}
                disabled={isLoading}
                className="mt-8 w-full h-14 rounded-2xl bg-[#C62828] hover:bg-[#B71C1C] transition text-white text-lg font-semibold shadow-lg disabled:opacity-50"
              >
                {isLoading ? "Sending..." : "Send OTP"}
              </button>

              <div className="mt-8 flex items-center justify-center gap-2 text-[#8085A4]">

                <LockKeyhole size={18} />

                <span className="text-sm">
                  Your data is encrypted and secure.
                </span>

              </div>
            </>
          )}
        </div>
      </div>

      <ToastContainer />
    </>
  );
}

export default AuthPage;