import React, { useEffect, useState } from 'react';
import { getAllUsers } from '../../api';  

const TotalUsers = () => {
  const [totalUsers, setTotalUsers] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTotalUsers = async () => {
      try {
        const response = await getAllUsers(); 
        console.log("Fetched Users: ", response.data); // Check structure of data
        setTotalUsers(response.data.length);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching total users:", err);
        setError('Error fetching total users');
        setLoading(false);
      }
    };

    fetchTotalUsers();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="bg-white shadow-lg rounded-lg p-6">
      <h2 className="text-xl font-semibold text-gray-700">Total Users</h2>
      <p className="text-4xl font-bold text-blue-500">{totalUsers}</p>
    </div>
  );
};

export default TotalUsers;
