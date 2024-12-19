import React from 'react'

const RecentlyAddedUser = () => {
  return (
    <div className="bg-white shadow-lg rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-700">Recently Added Users</h2>
          <ul className="space-y-2">
            <li className="text-gray-600">John Doe - 10 min ago</li>
            <li className="text-gray-600">Jane Smith - 30 min ago</li>
            <li className="text-gray-600">Mike Johnson - 1 hr ago</li>
          </ul>
        </div>
  )
}

export default RecentlyAddedUser
