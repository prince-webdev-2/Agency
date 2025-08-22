import React from 'react'
import asserts from '../assets/assets'
import { motion } from "motion/react"

function OurWork() {
        let workData=[
                {
                        image: asserts.latestWork1,
                        title: 'Mobile app marketing',
                        description: 'We turn ideas into powerful digital solutions that connect...'
                },
                {
                        image: asserts.latestWork2,
                        title: 'Dashboard management',
                        description: 'We turn ideas into powerful digital solutions that connect...'
                },
                {
                        image: asserts.latestWork3,
                        title: 'Fitness app promotion',
                        description: 'We turn ideas into powerful digital solutions that connect...'
                }
        ]
  return (
    <div className='my-[2rem] pb-[1.5rem] bg-white dark:bg-[black] shadow-[0_1px_0px_0_#ccc] dark:shadow-[0_1px_0px_0_rgba(255,255,255,0.9)]' id='ourWork'>
        <motion.h2 initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 1}} viewport={{once: true}} className='text-xl sm:text-3xl font-semibold text-center dark:text-white sm:tracking-[5px]'>Our latest Work</motion.h2>
        <motion.p initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 1.3}} viewport={{once: true}} className='text-center mt-3 text-[#0000007e] dark:text-[#ffffff9d]'>Browse our portfolio of innovative digital projects that showcase creativity, performance, and results.</motion.p>
        <div className='grid grid-cols-1 sm:grid-cols-3 gap-[2rem] lg:w-[80%] lg:ms-[10%] w-[90%] ms-[5%] mt-3 sm:mt-[2rem]'>
                {
                        workData.map((item,index)=>(
                                <motion.div initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 1.6}} viewport={{once: true}} className='rounded-2xl border-2 border-[#ccccccb0] dark:border-[#cccccc3a] p-3 hover:scale-103 dark:hover:bg-[#0D1726] duration-300' key={index}>
                                        <img className='h-60 w-full rounded-2xl' src={item.image} alt="latest-work-img" />
                                        <h4 className=' mt-3 text-[1rem] font-semibold text-[#000000bb] dark:text-[#ffffffb1]'>{item.title}</h4>
                                        <p className='mt-1 text-[#0000007e] dark:text-[#ffffff69]'>{item.description}</p>
                                </motion.div>
                        ))
                }
        </div>
    </div>
  )
}

export default OurWork