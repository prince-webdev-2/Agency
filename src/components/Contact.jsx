import React from 'react'
import toast from 'react-hot-toast';
import { motion } from "motion/react"

function Contact() {
        const onSubmit= async (event)=>{
                event.preventDefault();
                
                const formData = new FormData(event.target);

                formData.append("access_key", "d1de6c8a-22bb-42da-bb73-0128491d5d7d");
                try{
                        const response = await fetch("https://api.web3forms.com/submit", {
                                method: "POST",
                                body: formData
                        });

                        const data = await response.json();

                        if (data.success) {
                                toast.success('Thank you for your submission !')
                                event.target.reset();
                        } else {
                                toast.error(data.message)
                                setResult(data.message);
                        }
                } catch(error){
                        toast.error(error.message)
                }               
        }
  return (
    <div className='mt-[2rem] pb-[1.5rem] bg-white dark:bg-[black] shadow-[0_1px_0px_0_#ccc] dark:shadow-[0_1px_0px_0_rgba(255,255,255,0.9)]' id='contact-us'>
        <motion.h2 initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 1}} viewport={{once: true}} className='text-xl sm:text-3xl font-semibold text-center dark:text-white sm:tracking-[5px]'>Reach out to us</motion.h2>
        <motion.p initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 1.3}} viewport={{once: true}} className='text-center mt-3 text-[#0000007e] dark:text-[#ffffff9d]'>Ready to grow your branch? Let's connect and build something exceptional together.</motion.p>
        <div className='lg:w-[50%] lg:ms-[25%] sm:w-[80%] sm:ms-[10%] w-[95%] ms-[2.5%] mt-4 sm:p-4'>
                <form action="" onSubmit={onSubmit}>
                        <motion.div initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 1.6}} viewport={{once: true}} className='sm:flex sm:gap-5'>
                                <div className='w-full sm:w-[50%] mb-4'>
                                        <label className='text-[#000000bb] dark:text-[#ffffffb1] text-xl ms-2' htmlFor="name">Name</label><br />
                                        <input className='outline-0 border-2 border-[#ccc] dark:text-[#ffffffb1] dark:border-[#cccccc3a] px-4 py-3 w-full rounded-lg' type="text" name='name' placeholder='Enter your name' id='name' required />
                                </div>
                                <div className='w-full sm:w-[50%] mb-4'>
                                        <label className='text-[#000000bb] dark:text-[#ffffffb1] text-xl ms-2' htmlFor="email">Email id</label><br />
                                        <input className='outline-0 border-2 border-[#ccc] dark:text-[#ffffffb1] dark:border-[#cccccc3a] px-4 py-3 w-full rounded-lg' type="email" name='email' placeholder='Enter your email' id='email' required />
                                </div>
                        </motion.div>
                        <motion.div initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 1.6}} viewport={{once: true}} className='w-full my-4'>
                                <label className='text-[#000000bb] dark:text-[#ffffffb1] text-xl ms-2' htmlFor="message">Message</label>
                                <textarea className='outline-0 border-2 border-[#ccc] dark:text-[#ffffffb1] dark:border-[#cccccc3a] px-4 py-3 w-full h-36 rounded-lg' name="message" id="message" placeholder='Enter your message' required ></textarea>
                        </motion.div>
                        <motion.button initial={{opacity: 0, y: 30}} whileInView={{opacity: 1, y: 0}} transition={{duration: 0.5, delay: 1.6}} viewport={{once: true}} className='text-[white] bg-[#1d1da4df] px-6 py-3 rounded-md hover:bg-[#00D492] duration-300' type='submit'>Submit<i class="ms-2 fa-solid fa-arrow-right"></i></motion.button>
                </form>
        </div>
    </div>
  )
}

export default Contact