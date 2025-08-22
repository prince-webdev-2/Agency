import React from 'react'
import { motion } from "motion/react"

function Footer() {
  return (
    <div className='px-[2.5%] bg-blue-100 dark:bg-[#00000073]'>
        <div className='sm:mt-[4rem] mt-[1rem] py-4 sm:py-[3rem] shadow-[0_1px_0px_0_#ccc] dark:shadow-[0_1px_0px_0_rgba(255,255,255,0.9)]'>
                <motion.h1 initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 0.6}} viewport={{once: true}} className='text-xl font-extrabold dark:text-white'>AGENC<span className='text-orange-400'>𝚈</span></motion.h1>
                <div className='grid grid-cols-1 sm:grid-cols-2 sm:gap-[15%]'>
                        <div>
                                <motion.p initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 1}} viewport={{once: true}} className='mt-3 text-[#0000007e] dark:text-[#ffffff69]'>From strategy to execution, we craft digital solutions that move your business forwad.</motion.p>
                                <motion.div initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 1}} viewport={{once: true}} className='flex justify-between lg:justify-start lg:gap-[2rem] my-5 sm:my-10'>
                                        <a className='text-[#0000007e] dark:text-[#ffffff69] font-semibold hover:text-black dark:hover:text-[white] duration-300' href="#trust">Home</a>
                                        <a className='text-[#0000007e] dark:text-[#ffffff69] font-semibold hover:text-black dark:hover:text-[white] duration-300' href="#services">Services</a>
                                        <a className='text-[#0000007e] dark:text-[#ffffff69] font-semibold hover:text-black dark:hover:text-[white] duration-300' href="#ourWork">Our work</a>
                                        <a className='text-[#0000007e] dark:text-[#ffffff69] font-semibold hover:text-black dark:hover:text-[white] duration-300' href="#contact-us">Testimonial</a>
                                </motion.div>
                        </div>
                        <div>
                                <motion.h4 initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 1}} viewport={{once: true}} className='text-[black] dark:text-[white] text-xl font-semibold mb-3'>Subscribe to our newsletter</motion.h4>
                                <motion.p initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 1}} viewport={{once: true}} className='text-[#0000007e] dark:text-[#ffffff69]'>The latest news, articles, and resources, sent to your inbox weekly.</motion.p>
                                <div className='flex gap-4 mt-3 sm:mt-7'>
                                        <motion.input initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 1}} viewport={{once: true}} className='outline-0 border-2 border-[#0000009d] dark:text-[#ffffffb1] dark:border-[#cccccc3a] px-4 py-3 w-full rounded-lg' type="email" placeholder='Enter your email' />
                                        <motion.button initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 1}} viewport={{once: true}} className='text-[white] bg-[#1d1da4df] px-6 py-3 rounded-md hover:bg-[#00D492] duration-300' type='button'>Susbcribe</motion.button>
                                </div>
                        </div>
                </div>
        </div>
        <div className='sm:flex sm:justify-between text-center py-4'>
                <motion.p initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 0.1}} viewport={{once: true}} className='text-[#0000007e] dark:text-[#ffffff69] hover:text-black dark:hover:text-white duration-300 my-4 sm:my-0'>Devloped by Prince Kumar</motion.p>
                <motion.p initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 1.3}} viewport={{once: true}} className='text-[#0000007e] dark:text-[#ffffff69] mb-4 sm:mb-0'>Copyright2025<span>&copy;</span>agency.ai - AllRightReserved.</motion.p>
                <div className='flex sm:justify-between justify-around gap-3'>
                        <motion.a initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 1.5}} viewport={{once: true}} href="#"><i class="fa-brands fa-facebook text-xl text-[#0000007e] dark:text-[#ffffff69] hover:text-black dark:hover:text-white duration-300"></i></motion.a>
                        <motion.a initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 1.7}} href="#"><i class="fa-brands fa-x-twitter text-xl text-[#0000007e] dark:text-[#ffffff69] hover:text-black dark:hover:text-white duration-300"></i></motion.a>
                        <motion.a initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 1.9}} href="#"><i class="fa-brands fa-instagram text-xl text-[#0000007e] dark:text-[#ffffff69] hover:text-black dark:hover:text-white duration-300"></i></motion.a>
                        <motion.a initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 2.1}} href="#"><i class="fa-brands fa-square-linkedin text-xl text-[#0000007e] dark:text-[#ffffff69] hover:text-black dark:hover:text-white duration-300"></i></motion.a>
                </div>
        </div>
    </div>
  )
}

export default Footer