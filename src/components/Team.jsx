import React from 'react'
import asserts from '../assets/assets'
import { motion } from "motion/react"

function Team() {
  let memberDetails=[
    {
      image: asserts.member8,
      name: 'Prince Kumar',
      position: 'CEO & Founder'
    },
    {
      image: asserts.member7,
      name: 'Manisha Kumari',
      position: 'Director'
    },
    {
      image: asserts.member2,
      name: 'James Walker',
      position: 'Ads manager'
    },
    {
      image: asserts.member3,
      name: 'Ryan Mitchell',
      position: 'Content marketer'
    },
    {
      image: asserts.member4,
      name: 'Albert Ekka',
      position: 'Content Writer'
    },
    {
      image: asserts.member5,
      name: 'Bruce Messi',
      position: 'Perfomance Manager'
    },
    {
      image: asserts.member6,
      name: 'Anil Foster',
      position: 'Senior Writer'
    },
    {
      image: asserts.member1,
      name: 'Praveen Tirkey',
      position: 'Marketing & Sales'
    }
  ]
  return (
    <div className='sm:mt-[4rem] mt-[1rem] pb-[1.5rem] bg-white dark:bg-[black] shadow-[0_1px_0px_0_#ccc] dark:shadow-[0_1px_0px_0_rgba(255,255,255,0.9)]'>
        <motion.h2 initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 1}} viewport={{once: true}} className='text-xl sm:text-3xl font-semibold text-center dark:text-white sm:tracking-[5px]'>Meet the team</motion.h2>
        <motion.p initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 1.3}} viewport={{once: true}} className='text-center mt-3 text-[#0000007e] dark:text-[#ffffff9d]'>A passionated team of digital experts dedicated to your brand's success</motion.p>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mt-5 gap-4'>
          {
            memberDetails.map((item,index)=>(
              <motion.div initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 1.6}} viewport={{once: true}} className='flex gap-5 py-3 px-7 items-center my-2 border-2 border-[#ccc] rounded-lg hover:scale-103 dark:border-[#cccccc3a] dark:hover:bg-[#0D1726] duration-300'>
                <div>
                  <img src={item.image} alt="member-image" />
                </div>
                <div>
                  <h4 className=' mt-3 text-[1rem] font-semibold text-[#000000bb] dark:text-[#ffffffb1]'>{item.name}</h4>
                  <p className='mt-1 text-[#0000007e] dark:text-[#ffffff69]'>{item.position}</p>
                </div>
              </motion.div>
            ))
          }
        </div>
    </div>
  )
}

export default Team