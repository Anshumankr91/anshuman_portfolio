import React from 'react'
import { motion } from 'framer-motion'
import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt, FaPhone, FaTwitter } from 'react-icons/fa'

const Contact = () => {
  return (
    <motion.div  className='md:w-1/2'
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            id='contact'
            className="py-20 bg-[#1f1f1f]">
                  <div className='container mx-auto px-6'>
            
                <h2 className='text-3xl font-bold text-center mb-4'>Get <span className='text-purple-400'>In Touch</span>     
               </h2>
              <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>you contact me</p>
              <div div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto'>

                {/*form */}
                <div>
                  <form className='space-y-6'>
                    <div>
                      <label htmlFor="name" className='block text-gray-300 mb-2'> Your Name</label>
                      <input className='w-full bg-[#2d2d2d] border border-[#3d3d3d] rounded-lg px-4 py-3 outline-none'
                       type="text" />
                    </div>
                     <div>
                      <label htmlFor="name" className='block text-gray-300 mb-2'> Email Addres</label>
                      <input className='w-full bg-[#2d2d2d] border border-[#3d3d3d] rounded-lg px-4 py-3 outline-none'
                       type="email" />
                    </div>
                     <div>
                      <label htmlFor="name" className='block text-gray-300 mb-2'>your Message</label>
                      <textarea className='w-full bg-[#2d2d2d] border border-[#3d3d3d] rounded-lg px-4 py-3 outline-none'
                       type="text" />
                    </div>
                    <button className='w-full px-6 py-3 bg-purple-500 rounded-lg font-medium hover:bg-purple-700 transition duration-300 cursor-pointer'>send</button>


                  </form>

                </div>
                {/*location and number */}
                <div className='space-y-8'>
                  {/*location */}
                  <div className='flex items-start'>
                    <div className='text-purple-500 text-2xl mr-4'>
                      <FaMapMarkerAlt/> 
                    </div>
                    <div>
                      <h3  className='text-lg font-semibold mb-2'>Location</h3>
                      <p className='text-gray-400'>Delhi,Ashok Nager</p>
                      
                    </div>
                  </div>
                  {/*email */}
                   <div className='flex items-start'>
                    <div className='text-purple-500 text-2xl mr-4'>
                      <FaEnvelope/> 
                    </div>
                    <div>
                      <h3  className='text-lg font-semibold mb-2'>Email</h3>
                      <p className='text-gray-400'>anshumankr2000@gmail.com</p>
                      
                    </div>
                  </div>
                  {/*contact */}
                   <div className='flex items-start'>
                    <div className='text-purple-500 text-2xl mr-4'>
                      <FaPhone/> 
                    </div>
                    <div>
                      <h3  className='text-lg font-semibold mb-2'>contact</h3>
                      <p className='text-gray-400'>+917426810556</p>
                    </div>
                  </div>
                  {/*git */}
                  <div className='pt-4'>
                    <h3 className='text-lg font-semibold mb-4'>Follow Me</h3>
                    <div className='flex space-x-4'>
                   <a href="#" className='inline-flex items-center px-6 py-3 border border-purple-500 rounded-lg font-medium hover:bg-purple-700 transition duration-300'>
                    <FaGithub/>
                   </a>
                    <a href="#" className='inline-flex items-center px-6 py-3 border border-purple-500 rounded-lg font-medium hover:bg-purple-700 transition duration-300'>
                    <FaLinkedin/>
                   </a>
                    <a href="#" className='inline-flex items-center px-6 py-3 border border-purple-500 rounded-lg font-medium hover:bg-purple-700 transition duration-300'>
                    <FaTwitter/>
                   </a>
                    </div>
                  </div>
              
                </div>
              </div>
              </div>
              

              


    </motion.div>
  )
}

export default Contact