import React from 'react'
import asserts from '../assets/assets'
import { motion } from "motion/react"

const Navbar = ({theme, setTheme, active, setActive, navToggle, setNavToggle}) => {
  return (
    <motion.div initial={{opacity: 0, y: -50}} animate={{opacity: 1, y: 0}} transition={{duration: 0.6, ease: 'easeOut'}} className="flex z-[100] justify-between items-center py-4 sticky top-0 bg-white dark:bg-black shadow-[0_1px_0px_0_#ccc] dark:shadow-[0_1px_0px_0_rgba(255,255,255,0.9)]" id='navbar'>
      <h1 className='text-xl font-extrabold dark:text-white shadow-xl'>AGENC<span className='text-orange-400'>𝚈</span></h1>
      <div className={`sm:flex max-sm:flex max-sm:flex-col sm:gap-6 max-sm:fixed max-sm:top-[80px] max-sm:right-0 max-sm:bottom-0 max-sm:text-center max-sm:p-4 max-sm:bg-[#ccc] max-sm:w-[60%] max-sm:h-screen max-sm:z-[999] max-sm:rounded-tl-2xl dark:text-white max-sm:dark:bg-black transition-all ${navToggle ? 'slideIn' : 'slideOut'}`}>
        <a className={`hover:text-emerald-400 duration-200 max-sm:mb-2 max-sm:text-xl ${active==='Home'? 'text-amber-500' : ''}`} onClick={()=>{setActive('Home'),setNavToggle(false)}} href="#trust">Home</a>
        <a className={`hover:text-emerald-400 duration-200 max-sm:mb-2 max-sm:text-xl ${active==='Services'? 'text-amber-500' : ''}`} onClick={()=>{setActive('Services'),setNavToggle(false)}} href="#services">Services</a>
        <a className={`hover:text-emerald-400 duration-200 max-sm:mb-2 max-sm:text-xl ${active==='Our Work'? 'text-amber-500' : ''}`} onClick={()=>{setActive('Our Work'),setNavToggle(false)}} href="#ourWork">Our Work</a>
        <a className={`hover:text-emerald-400 duration-200 max-sm:mb-2 max-sm:text-xl ${active==='Testimonial'? 'text-amber-500' : ''}`} onClick={()=>{setActive('Testimonial'),setNavToggle(false)}} href="#contact-us">Testimonial</a>
      </div>
      <div className='flex gap-2 sm:gap-4 items-center'>
        <div className={`p-2 border-2 border-[#ccc] rounded-full cursor-pointer ${theme==='light' ? 'bg-[#000000cf]' : 'bg-emerald-400'}`} onClick={() => setTheme(prev => prev === 'light' ? 'dark' : 'light')}>
          <i className={`w-[2rem] text-white ${theme==='light' ? 'fa-regular fa-moon' : 'fa-regular fa-lightbulb'}`}></i>
        </div>
        <a href="#"><button className='flex gap-1 items-center text-white bg-[#1d1da4c7] px-6 py-3 rounded-4xl cursor-pointer hover:bg-emerald-400 duration-200 font-[300]' type='button'>Connect<i className="fa-solid fa-arrow-right"></i></button></a>
        <button className='sm:hidden w-[3rem] cursor-pointer dark:text-white text-2xl' type='button' onClick={()=>setNavToggle(!navToggle)}><i className={`${navToggle? 'fa-solid fa-xmark' : 'fa-solid fa-bars-staggered'}`}></i></button>
      </div>
    </motion.div>
  )
}

export default Navbar