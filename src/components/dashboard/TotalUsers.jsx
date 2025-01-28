import React from "react";

const TotalUsers = ({ title, count, icon }) => {
  return (
    <div className="bg-white flex flex-col items-center  text-center shadow-lg rounded-lg p-6 transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
      <p className="text-4xl text-center py-4 ">{icon}</p>
      {/* Card Header */}
      <h2 className="text-xl font-semibold text-gray-700 mb-4">{title}</h2>

      {/* Count with Gradient Text */}
      <p className="text-5xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
        {count}
      </p>
    </div>
  );
};

export default TotalUsers;
