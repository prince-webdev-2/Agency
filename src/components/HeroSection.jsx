import React from 'react'
import asserts from '../assets/assets'
import { motion } from "motion/react"

function HeroSection() {
  return (
    <div className='bg-white dark:bg-[black] py-[3rem] shadow-[0_1px_0px_0_#ccc] dark:shadow-[0_1px_0px_0_rgba(255,255,255,0.9)]'>
        <div className='flex justify-around'>
                <motion.div initial={{opacity: 0, y: 20}} whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 0.7}} viewport={{once: true}} className='flex border-2 border-[#ccc] px-4 py-2 rounded-2xl'>
                        <img src={asserts.face1} alt="" />
                        <img className='-ms-[10px]' src={asserts.face2} alt="" />
                        <img className='-ms-[10px]' src={asserts.face3} alt="" />
                        <img className='-ms-[10px]' src={asserts.face4} alt="" />
                        <p className='ms-[10px] dark:text-white'>Trusted by 10K people</p>
                </motion.div>
        </div>
        <div className='mt-6 dark:text-white'>
                <motion.h1 initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 1}} viewport={{once: true}} className='text-center text-4xl font-semibold sm:tracking-[5px]'>Turning imagination into <span className='text-[#1d1da4]'>digital</span> impact.</motion.h1>
                <motion.p initial={{opacity: 0, y: 20}} whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 1.2}} viewport={{once: true}} className='text-center mt-3 text-[#0000007e] dark:text-[#ffffff9d]'>Creating meaningful connections and turning big ideas<br className='hidden sm:block' />into intreactive digital experiences.</motion.p>
                <motion.div initial={{opacity: 0, y: 20}} whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 1.4}} viewport={{once: true}} className='relative mt-6'>
                        <img className='relative lg:w-[70%] lg:h-[50vh] mx-auto rounded-lg z-[10]' src={asserts.hero1} alt="hero-1" />
                        <img className='absolute -top-[20px] lg:left-[45%] z-0 dark:hidden shadow-2xl rounded-lg' src={asserts.heroBg} alt="" />                     
                </motion.div>
        </div>
    </div>
  )
}

export default HeroSection