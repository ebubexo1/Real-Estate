import React from 'react'
import { assets } from '../assets/assets'
import { motion } from 'framer-motion'

const About = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -200 }}
      transition={{ duration: 1.5 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className='flex flex-col items-center justify-center container mx-auto p-14 md:px-20 lg:px-32 w-full overflow-hidden' 
      id='About'
    >
        <motion.h1 
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          viewport={{ once: true }}
          className='text-2xl sm:text-4xl font-bold mb-2'
        >
          About <span className='underline underline-offsets-4 decoration-1 under font-light'>Our Brand</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6 }}
          viewport={{ once: true }}
          className='text-gray-500 max-w-80 text-center mb-8'
        >
          Passionate About Properties, Dedicated to our Vision.
        </motion.p>
        
        <div className='flex flex-col md:flex-row items-center md:items-start md:gap-20'>
            <motion.img 
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.5, delay: 0.9 }}
              viewport={{ once: true }}
              src={assets.brand_img2} 
              alt="" 
              className='w-full sm:w-1/2 max-w-lg'
            />
            
            <motion.div 
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.5, delay: 1.2 }}
              viewport={{ once: true }}
              className='flex flex-col items-center md:items-start mt-10 text-gray-600'
            >
                <div className='grid grid-cols-2 gap-6 md:gap-10 w-full 2xl:pr-28'>
                    <div>
                        <p className='text-4xl font-medium text-gray-800'>10+</p>
                        <p>Years of Experience</p>
                    </div>
                    <div>
                        <p className='text-4xl font-medium text-gray-800'>12+</p>
                        <p>Projects Completed</p>
                    </div>
                    <div>
                        <p className='text-4xl font-medium text-gray-800'>20+</p>
                        <p>Mn. sq. Ft. Delivered</p>
                    </div>
                    <div>
                        <p className='text-4xl font-medium text-gray-800'>25+</p>
                        <p>Ongoing Project</p>
                    </div>
                </div>
                <p className='my-10 max-w-lg'>
                  we are a team of passionate real estate professionals dedicated to helping you find your dream property. With over 20 years of experience, we have successfully completed more than 12 projects, delivering over 20 million square feet of space. Our ongoing projects reflect our commitment to excellence and innovation in the real estate industry.
                </p>
                <button className='bg-blue-600 text-white rounded px-8 py-2'>Learn more</button>
            </motion.div>
        </div>
    </motion.div>
  )
}

export default About