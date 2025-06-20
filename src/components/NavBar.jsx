import React from 'react';
import { NavLink } from 'react-router-dom';
import { LiaHeart } from "react-icons/lia";
import { useMusicColor } from './ColorContext';

function NavBar() {
  const {textColor}=useMusicColor();
  return (
    <nav className='fixed w-full top-0 z-50 bg-white/1 backdrop-blur-sm p-1 shadow-lg'>
      <div className='container mx-auto flex justify-between items-center'>

        <NavLink 
          to="/gallery" 
          className={({ isActive }) =>
            `text-sm font-pixel ${isActive ? textColor : 'text-white'}`
          }>
          GALLERY
        </NavLink>

        <NavLink 
          to="/" 
          className={({ isActive }) =>
            `text-sm font-pixel flex items-center gap-1 ${isActive ? textColor : 'text-white'}`
          }>
          HOME <LiaHeart className='mt-[2px]' />
        </NavLink>

        <NavLink 
          to="/future" 
          className={({ isActive }) =>
            `text-sm font-pixel ${isActive ? textColor : 'text-white'}`
          }>
          FUTURE
        </NavLink>

      </div>
    </nav>
  );
}

export default NavBar;
