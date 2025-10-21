import React from 'react'


function UserCard({ user }) {

  const userEmail = user.email
  const userName = user.name

  return (

    <div className="border rounded-lg shadow-md p-4 bg-white hover:shadow-lg transition-shadow">
      <h3 className="text-xl font-semibold text-blue-700">{userName}</h3>
      <p className="text-gray-600">{userEmail}</p>
      <p className="text-gray-500 text-sm mt-2">{user.website}</p>
    </div>
  )
}

export default UserCard