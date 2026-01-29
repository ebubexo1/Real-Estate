import React, { useEffect, useState } from 'react'  // Added useState here
import { FaGreaterThan } from "react-icons/fa6";
import { FaLessThan } from "react-icons/fa6";
import { motion } from 'framer-motion'
import { assets, projectsData } from '../assets/assets'

const Project = () => {
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(1);

  useEffect(()=>{
    const updateCardsToShow = () =>{
      if (window.innerWidth >= 1024){
        setCardsToShow(projectsData.length);

      }else{
        setCardsToShow(1)
      }
    };
      updateCardsToShow();

      window.addEventListener('resize', updateCardsToShow);
      return () => window.removeEventListener('resize', updateCardsToShow); 
    
  },[])

  const nextProject = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % projectsData.length);
  }
  const prevProject = () => {
    setCurrentIndex((prevIndex) => prevIndex === 0 ? projectsData.length - 1 : prevIndex - 1);
  }
  
  return (
    <div className='container mx-auto py-4 pt-20 px-6 md:px-20 lg:px-32 my-20 w-full overflow-hidden' id='Projects'>
        <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>Projects <span className='underline underline-offset-4 decoration-1 under font-light'>Completed</span></h1>
        <p className='text-center text-gray-500 mb-8 max-auto'>Crafting Spaces, Building Legacies-Explore Our Portfolio</p>

        {/* slider buttons */}
        <div className='flex justify-end items-center mb-8'>
          <button onClick={prevProject}
          className='p-3 bg-gray-200 rounded mr-2 hover:bg-gray-300' aria-label='Previous project'>
            <FaLessThan />
          </button>
          <button onClick={nextProject}
          className='p-3 bg-gray-200 rounded mr-2 hover:bg-gray-300' aria-label='Next project'>
            <FaGreaterThan />
          </button>
        </div>

        {/* projects slider */}
        <div className='overflow-hidden'>
          <div className='flex gap-8 transition-transform duration-500 ease-in-out'
          style={{transform: `translateX(-${(currentIndex * 100) / cardsToShow}%)`}}
          >
            {projectsData.map((project, index) => (
              <div key={index} className='relative flex-shrink-0 w-full sm:w-1/4'>
                {/* Image container with fixed height and zoom effect */}
                <div className='overflow-hidden rounded-lg shadow-lg h-72 md:h-80 lg:h-96'>
                  <motion.img 
                    src={project.image} 
                    alt={project.title}
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    className='w-full h-full object-cover cursor-pointer'
                  />
                </div>
                
                {/* Project info below image */}
                <div className='mt-4'>
                  <h3 className='text-xl font-semibold text-gray-800'>{project.title}</h3>
                  <p className='text-gray-600 text-sm mt-1'>{project.location}</p>
                  <p className='text-blue-600 font-bold mt-2'>{project.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
    </div>
  )
}

export default Project