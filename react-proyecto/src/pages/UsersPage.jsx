import React, { useState, useEffect } from 'react'
import UserCard from '../components/UserCard'

function UsersPage() {

  const [users, setUsers] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  
  const fetchUsers = async () => {
    try {
  
      const response = await fetch('https://jsonplaceholder.typicode.com/users')
      const data = await response.json()
      setUsers(data) 
    } catch (error) {
      console.error('Error al cargar usuarios:', error)
    } finally {
      setIsLoading(false) 
    }
  }

 
  useEffect(() => {
    fetchUsers()
  }, [])


  if (isLoading) {
    return <p className="text-xl">Cargando usuarios...</p>
  }

 
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Lista de Usuarios</h1>
      
  
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {users.map((user) => (
        
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  )
}

export default UsersPage