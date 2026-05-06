import React from 'react'
import { motion } from 'framer-motion'
import { projects } from '../assets/assets'
import ProjectsCard from './ProjectsCard';
import { FaArrowRight } from 'react-icons/fa';

const Project = () => {
  return (
    <motion.div    className='md:w-1/2'
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            id='projects'
            className="py-20 bg-[#1f1f1f]">
              <div className='container mx-auto px-6'>
                <h2 className='text-3xl font-bold text-center mb-4'>My <span className='text-purple-400'>Projects</span>
                        </h2>
                           <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>A selection of my recent work</p>
                           <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto'>
                            {/* project cards */}
                            {
                              projects.map((Project, index)=>(
                              <ProjectsCard key={index} {...Project}/>
                              ))

                            }


                           </div>

                           <div className='text-center mt-12'>
                            <a href="#" className='inline-flex items-center px-6 py-3 border border-purple-500 rounded-lg font-medium hover:bg-purple-700 transition duration-300'>
                              <span>view more project</span>
                              <FaArrowRight className='ml-2'/>
                            </a>

                           </div>

              </div>
    

    </motion.div>
    
  )
}

export default Project