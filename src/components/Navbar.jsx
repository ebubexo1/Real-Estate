import React, {useState} from 'react'
import {assets} from '../assets/assets'

const Navbar = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  return (
    <div className='absolute top-0 left-0 w-full z-10'>
        <div className='container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32 bg-transparent'>
            {/* Fixed logo size */}
            <img src={assets.logo} alt="Logo" className='w-24' /> 
            
            <ul className='hidden md:flex gap-7 text-white'>
                <a href="#Header" className='cursor-pointer hover:text-gray-400'>Home</a>
                <a href="#About" className='cursor-pointer hover:text-gray-400'>About</a>
                <a href="#Projects" className='cursor-pointer hover:text-gray-400'>Project</a>
                <a href="#Testimonials" className='cursor-pointer hover:text-gray-400'>Testimonials</a>
            </ul>
            
            <button className='hidden md:block bg-white px-8 py-2 rounded-full'>Sign up</button>
            
            {/* CSS Hamburger menu - 3 lines */}
            <div 
              onClick={() => setShowMobileMenu(true)} 
              className='md:hidden flex flex-col gap-1 cursor-pointer self-start'
            >
              <div className='w-7 h-0.5 bg-white'></div>
              <div className='w-7 h-0.5 bg-white'></div>
              <div className='w-7 h-0.5 bg-white'></div>
            </div>
        </div>
        
        {/* Mobile menu */}
        <div className={`md:hidden ${showMobileMenu ? 'fixed w-full' : 'hidden'}`}>
          <div className='fixed top-0 right-0 bottom-0 w-full z-20 overflow-hidden bg-white'>
            <div className='flex justify-end p-6 cursor-pointer'>
              {/* CSS Close icon - X */}
              <div 
                onClick={() => setShowMobileMenu(false)}
                className='text-3xl font-light'
              >
                ✕
              </div>
            </div>
            <ul className='flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium'>
              <a onClick={() => setShowMobileMenu(false)} href="#Header" className='px-4 py-2 rounded-full inline-block'>Home</a>
              <a onClick={() => setShowMobileMenu(false)} href="#About" className='px-4 py-2 rounded-full inline-block'>About</a>
              <a onClick={() => setShowMobileMenu(false)} href="#Projects" className='px-4 py-2 rounded-full inline-block'>Projects</a>
              <a onClick={() => setShowMobileMenu(false)} href="#Testimonials" className='px-4 py-2 rounded-full inline-block'>Testimonials</a>
            </ul>
          </div>
        </div>
    </div>
  )
}

export default Navbar