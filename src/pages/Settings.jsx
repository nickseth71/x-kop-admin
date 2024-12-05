import React, { useEffect, useState } from 'react';
import useHttpRequest from '../hooks/useHttpRequest';

function SettingsAll() {
  const [commissionRate, setCommissionRate] = useState(0);
  const { data, fetchData } = useHttpRequest();

  const handleInputChange = (e) => {
    const value = parseFloat(e.target.value);
    // Prevent negative values
    if (value >= 0 || isNaN(value)) {
      setCommissionRate(value || 0);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // console.log(`Commission rate set to: ${commissionRate}%`);
    // /api/v1/admin/addSettings   getSettings   commissionPrice
    await fetchData("/api/v1/admin/addSettings","POST", {commissionPrice:commissionRate})
  };


  useEffect(()=>{
    ;(async ()=>{
      await  await fetchData("/api/v1/admin/getSettings","GET");
    })()
  },[])

  useEffect(()=>{
    if(data){
      console.log("check====",data)
      setCommissionRate(data.commissionPrice)
    }
  },[data])

  return (
    <div className="flex flex-col items-center p-4 bg-gray-100 rounded-lg shadow-md">
      <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4">
        <label htmlFor="commissionRate" className="text-lg font-medium">
          Commission Rate (%):
        </label>
        <input
          type="number"
          id="commissionRate"
          value={commissionRate}
          onChange={handleInputChange}
          className="p-2 border rounded-md w-64"
          placeholder="Enter commission rate"
          min="0" // HTML validation to prevent negatives on form submission
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
        >
          Save
        </button>
      </form>
    </div>
  );
}

export default SettingsAll;
