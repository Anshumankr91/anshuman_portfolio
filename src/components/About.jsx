import React from 'react'
import { motion } from 'framer-motion'
import { aboutInfo, assets } from '../assets/assets'


const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true }}
      id="about"
      className='py-20 bg-[#1f1f1f]'
    >
      <div className='container mx-auto px-4'>

        {/* Heading */}
        <h2 className='text-3xl font-bold text-center mb-4'>
          About <span className='text-purple-500'>Me</span>
        </h2>

        <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>
          Get to know more about my background and passion
        </p>

        {/* Image + Text */}
        <div className='flex flex-col md:flex-row items-center gap-12'>

          {/* Image */}
          <div className='md:w-1/2 rounded-2xl overflow-hidden'>
            <motion.img
              src={assets.profileImg}
              alt="profile"
              className='w-full h-full object-cover'
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              viewport={{ once: false, amount: 0.2 }}
            />
          </div>

          {/* Text Content */}
          <motion.div
            className='md:w-1/2'
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: false, amount: 0.2 }}
          >
            <div className='rounded-2xl p-1'>
              <h3 className='text-2xl font-semibold mb-6'>My Journey</h3>

             <p className='text-gray-300 mb-6'>My journey into  full stack development started with a curiosity to understand how websites work behind the scenes. I began with HTML, CSS, and JavaScript to build simple static pages.</p>

              <p className='text-gray-300 mb-12'> As I progressed, I learned React to build dynamic user interfaces and Node.js with Express to create backend APIs. I also worked with MongoDB to manage databases and built full-stack MERN applications  </p>.
              {/*cards */}
             {/* <div  className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto'>
                        {
                          aboutInfo.map((data,index)=>(
                            <div key={index} className='bg-[#2d2d2d] rounded-2xl p-6  hover:translate-y-2 transition duration-300'
                            >
                              <div className='text-purple-400 text-xl mb-4'>
                                <data.icon/>
                                <h3 className='text-lg font-semibold mb-3'>{data.title}</h3>
                               <p className='text-gray-400'>{data.description}</p>


              
                              </div>
              
                            </div>
                          ))
                        }
              
              </div>   */}

               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto"> 
                {
                 
                  aboutInfo.map((data,index)=>(
                    <div key={index} className='bg-[#2d2d2d] rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-2 cursor-pointer '>
                      <div className='text-purple-400 text-xl mb-4'>
                        <data.icon/>

                      </div>
                      <h3 className='text-lg font-semibold mb-3'>{data.title}</h3>
                      <p className='text-gray-400'>{data.description}</p>

                    </div>

                  ))
                }

              </div>
              
               
              
            </div>
          </motion.div>

        </div>
      </div>
    </motion.div>
  )
}

export default About