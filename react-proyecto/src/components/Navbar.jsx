import React from 'react'
import { Link } from 'react-router-dom' 

function Navbar() {
  return (

    <nav className="flex justify-between items-center bg-gray-800 p-4 text-white">
      <div className="text-xl font-bold">Barra de navegacion</div>
      <div className="flex gap-4">
        <Link to="/" className="hover:text-gray-300">
          Inicio
        </Link>
        <Link to="/users" className="hover:text-gray-300">
          Usuarios
        </Link>
      </div>
    </nav>
  )
}


export default Navbar