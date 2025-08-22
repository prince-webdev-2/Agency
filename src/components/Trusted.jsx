import React, { useState, useEffect } from 'react';
import asserts from '../assets/assets';
import { motion } from "motion/react"

function Trusted() {
  const [isTabletOrBelow, setIsTabletOrBelow] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsTabletOrBelow(window.innerWidth < 1024); // lg breakpoint (1024px)
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <motion.div initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 0.6}} viewport={{once: true}} className='mt-3 dark:bg-black dark:text-white py-[2rem] sm:py-[3rem] shadow-[0_1px_0px_0_#ccc] dark:shadow-[0_1px_0px_0_rgba(255,255,255,0.9)]' id='trust'>
      <motion.h3 initial={{opacity: 0, y: 20}} whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 0.9}} viewport={{once: true}} className='text-xl sm:text-3xl font-semibold text-center dark:text-white sm:tracking-[5px]'>Trusted by Leading Companies</motion.h3>
      <motion.div initial='hidden' whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 1.2}} viewport={{once: true}} className='flex mt-2 justify-center md:w-[60%] sm:w-[90%] sm:mx-auto p-4 overflow-x-auto scrollbar-hidden'>
        <motion.div initial='hidden' whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 1.2}} viewport={{once: true}} className={`flex ${isTabletOrBelow ? 'slider gap-x-2' : 'lg:justify-between'}`}>
          <img className="sm:mx-8 mx-6" src={asserts.company1} alt="company-1" />
          <img className="sm:mx-8 mx-6" src={asserts.company2} alt="company-2" />
          <img className="sm:mx-8 mx-6" src={asserts.company3} alt="company-3" />
          <img className="sm:mx-8 mx-6" src={asserts.company4} alt="company-4" />
          <img className="sm:mx-8 mx-6" src={asserts.company5} alt="company-5" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default Trusted;
