import React from 'react';
import TotalUsers from '../components/dashboard/TotalUsers';
import RecentlyAddedUser from '../components/dashboard/RecentlyAddedUser';
import TotalTransactions from '../components/dashboard/TotalTransactions';
import ActiveOfficers from '../components/dashboard/ActiveOfficers';
import ActiveUsers from '../components/dashboard/ActiveUsers';

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-white  p-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        
        <div>
          {/* Total Users Card */}
          <TotalUsers/>
        </div>

        
        <div>
          {/* Active Users Card */}
          <ActiveUsers/>
        </div>

        
        <div>
          {/* Active Officers Card */}
          <ActiveOfficers/>
        </div>

       
      <div>
         {/* Total Transactions Card */}
        <TotalTransactions/>
      </div>

       
        <div>
           {/* Recently Added Users Card */}
          <RecentlyAddedUser/>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
