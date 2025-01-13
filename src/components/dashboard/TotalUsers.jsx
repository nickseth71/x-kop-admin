import React from 'react';


const TotalUsers = ({title,count}) => {

  return (
    <div className="bg-white shadow-lg rounded-lg p-6">
      <h2 className="text-xl font-semibold text-gray-700">{title}</h2>
      <p className="text-4xl font-bold text-blue-500">{count}</p>
    </div>
  );
};

export default TotalUsers;
