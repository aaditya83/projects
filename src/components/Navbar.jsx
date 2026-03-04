import React from 'react'

function Navbar(props) {
  return (
    <nav className="flex bg-slate-500 text-white justify-between items-center py-3 px-4 sm:px-6 w-full max-w-xl mx-auto rounded-lg">
      <div className="logo">
        <span className='text-lg sm:text-xl font-bold'>itodo</span>
      </div>
      <ul className='flex gap-4 sm:gap-8'>
        <li className='cursor-pointer hover:text-slate-200 hover:font-bold hover:transition-all'>home</li>
        <li className='cursor-pointer hover:text-slate-200 hover:font-bold hover:transition-all'>tasks</li>
      </ul>
    </nav>
  )
}

export default Navbar
