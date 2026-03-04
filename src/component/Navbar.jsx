import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex flex-row justify-evenly items-center gap-4 mt-[1.2rem]'>
      < NavLink to="/">
        Home
      </NavLink>

      <NavLink to="/paste">
        Pastes
      </NavLink>
    </div>
  )
}

export default Navbar
