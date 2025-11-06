import React from 'react'
import { Link } from 'react-router-dom'
import WeDrinkLogo from '../assets/wedrink-logo.png'

const Navbar: React.FC = () => {
  return (
    <nav className="flex items-center justify-between p-4">
      <div className="flex items-center">
        <img src={WeDrinkLogo} alt="WeDrink Logo" className="h-12 mr-4" />
        <h1 className="text-2xl font-bold text-gray-800">WeDrink</h1>
      </div>
      <div className="space-x-6">
        <Link to="/" className="text-gray-600 hover:text-gray-900">About</Link>
        <Link to="/" className="text-gray-600 hover:text-gray-900">Menu</Link>
        <Link to="/" className="text-gray-600 hover:text-gray-900">Trending</Link>
        <Link to="/" className="text-gray-600 hover:text-gray-900">Account</Link>
      </div>
    </nav>
  )
}

export default Navbar
