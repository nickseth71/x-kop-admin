import React from 'react';
import { useNavigate } from 'react-router-dom'; // Assuming you're using React Router

function NoPage() {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate('/'); // Navigate to the home page
  };

  return (
    <div className="flex flex-col justify-center items-center h-[100vh] bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <h1 className="text-[48px] font-bold mb-4 animate-bounce">
        <span className="text-red-500">404</span> Page Not Found!
      </h1>
      <p className="text-[18px] text-gray-300 mb-8 text-center">
        Oops! The page you're looking for doesn't exist or has been moved.
      </p>
      <button
        onClick={handleGoHome}
        className="px-6 py-3 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition-all duration-300 transform hover:scale-105"
      >
        Go Back Home
      </button>
    </div>
  );
}

export default NoPage;