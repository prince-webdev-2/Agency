import React from 'react'
import { motion } from "motion/react"

function Services() {
        let servicesData=[
                {
                        title: 'Advertising',
                        description: 'We turn bold ideas into powerful digital solutions that connect, engage...',
                        image: 'fa-solid fa-bars-progress'
                },
                {
                        title: 'Content marketing',
                        description: 'We turn bold idead into powerful digital solutions that connect, engage...',
                        image: 'fa-brands fa-elementor'
                },
                {
                        title: 'Content writing',
                        description: 'We turn bold idead into powerful digital solutions that connect, engage...',
                        image: 'fa-solid fa-pen-to-square'
                },
                {
                        title: 'Social media',
                        description: 'We turn bold idead into powerful digital solutions that connect, engage...',
                        image: 'fa-brands fa-twitter'
                }
        ]
  return (      
    <div className='bg-white dark:bg-[black] shadow-[0_1px_0px_0_#ccc] dark:shadow-[0_1px_0px_0_rgba(255,255,255,0.9)]' id='services'>
        <motion.h2 initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 1}} viewport={{once: true}} className='text-xl sm:text-3xl font-semibold text-center dark:text-white sm:tracking-[5px]'>How can we help?</motion.h2>
        <p className='text-center mt-3 text-[#0000007e] dark:text-[#ffffff9d]'>From strategy, we craft digital solution that move your business forward.</p>
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-[2rem] lg:w-[80%] lg:ms-[10%] w-[90%] ms-[5%] py-5'>
                {
                        servicesData.map((item,index)=>(
                                <motion.div initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 1}} viewport={{once: true}} key={index} className='rounded-lg border-2 border-[#ccccccb0] dark:border-[#cccccc3a] p-2 flex items-center gap-5 dark:hover:bg-[#0D1726] hover:scale-103 duration-300'>
                                        <div className='border-4 dark:border-[#323B4C] border-[#cccccc6a] p-3 rounded-full'>
                                                <i className={`${item.image} text-3xl text-[#2546BE]`}></i>
                                        </div>
                                        <div>
                                                <h4 className='text-[1rem] font-semibold text-[#000000bb] dark:text-[#ffffffb1]'>{item.title}</h4>
                                                <p className='mt-1 text-[#0000007e] dark:text-[#ffffff69]'>{item.description}</p>
                                        </div>
                                </motion.div>
                        ))
                }
        </div>
    </div>
  )
}

export default Services