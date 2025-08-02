import React from 'react'

const Navbar = () => {
  return (
    <nav className="bg-slate-800 text-white px-6 py-4 flex justify-between items-center">
      <div className="text-xl font-bold">HypeKart</div>
      <ul className="hidden md:flex space-x-6">
        <li className="hover:text-yellow-400 cursor-pointer">Home</li>
        <li className="hover:text-yellow-400 cursor-pointer">Products</li>
        <li className="hover:text-yellow-400 cursor-pointer">About</li>
        <li className="hover:text-yellow-400 cursor-pointer">Contact</li>
      </ul>
      {/* Mobile menu icon */}
      <div className="md:hidden">
        <svg
          className="w-6 h-6"
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </div>
    </nav>
  )
}

export default Navbar
