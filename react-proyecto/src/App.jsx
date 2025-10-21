import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './components/Navbar'

function App() {
  return (
    <div>
     
      <Navbar />
      
     
      <div className="p-8">
        <Outlet />
      </div>
    </div>
  )
}

export default App