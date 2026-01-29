import React from 'react'
import Navbar from './Navbar'
import { motion } from 'framer-motion'

const Header = () => {
  return (
    <div className='min-h-screen mb-4 bg-cover bg-center flex 
    items-center w-full overflow-hidden' style={{backgroundImage: "url('/header_img.jpeg')"}} id='Header'>
        <Navbar/>
        <div className='container text-center mx-auto py-4 px-6 md:px-20 lg:px-32 text-white '> 
        
        <motion.h2 
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.3 }}  // Changed from 1, 0.2
          viewport={{ once: true }}
          className='text-5xl sm:text-6xl md:text-[82px] inline-block
          max-w-3xl font-semibold pt-20 '
        >
          Explore Home that fit your dreams
        </motion.h2>
        
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.8 }}  // Changed from 1, 0.6
          viewport={{ once: true }}
          className='space-x-6 mt-16'
        >
          <a href="#projects" className='border border-white px-8 py-3 rounded'>Projects</a>
          <a href="#Contact" className='bg-blue-500 px-8 py-3 rounded'>Contact Us</a>
        </motion.div>

        </div>

    </div>
  )
}

export default Header