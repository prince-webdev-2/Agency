import { useEffect, useRef, useState } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import Trusted from './components/Trusted'
import Services from './components/Services'
import OurWork from './components/OurWork'
import Team from './components/Team'
import Contact from './components/Contact'
import {Toaster} from 'react-hot-toast'
import Footer from './components/Footer'

function App() {
  const [count, setCount] = useState(0)
  let [theme, setTheme]= useState(localStorage.getItem('theme') ? localStorage.getItem('theme') : 'light')
  let [active, setActive]= useState('Home')
  let [navToggle, setNavToggle]= useState(false)

  useEffect(()=>{
    if(theme==='dark'){
      document.documentElement.classList.add('dark')
    } else{
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('theme', theme)
  },[theme])

  useEffect(()=>{
    const prefersDarkMode=window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(theme || (prefersDarkMode ? 'dark' : 'light'))
  },[])

  const dotRef= useRef(null)
  const outlineRef= useRef(null)
  // ref for custom cursor position tracking
  const mouse= useRef({x: 0, y: 0})
  const position= useRef({x: 0, y: 0})

  useEffect(()=>{
    const handleMouseMove= (e)=>{
      mouse.current.x =e.clientX
      mouse.current.y =e.clientY
    }
    document.addEventListener('mousemove',handleMouseMove)
    const animate =()=>{
      position.current.x+=(mouse.current.x-position.current.x)*0.1
      position.current.y+=(mouse.current.y-position.current.y)*0.1

      if(dotRef.current && outlineRef.current){
        dotRef.current.style.transform= `translate3d(${mouse.current.x-6}px, ${mouse.current.y-6}px, 0)`
        outlineRef.current.style.transform= `translate3d(${position.current.x-20}px, ${position.current.y-20}px, 0)`
      }

      requestAnimationFrame(animate)
    }
    animate()
    return()=>{
      document.removeEventListener('mousemove', handleMouseMove)
    }
  },[])

  return (
    <div className='w-full dark:bg-black'>
      <div className='w-[95%] ms-[2.5%] dark:bg-black relative'>
        <Toaster />
        <Navbar theme={theme} setTheme={setTheme} active={active} setActive={setActive} navToggle={navToggle} setNavToggle={setNavToggle}/>
        <HeroSection />
        <Trusted />
        <Services />
        <OurWork />
        <Team />
        <Contact />
      </div>
      <Footer />

      {/* custom pointer ring */}
      <div ref={outlineRef} className='fixed top-0 left-0 h-10 w-10 rounded-full border border-primary pointer-events-none z-[9999]' style={{transition: 'transform 0.1s ease-out'}}></div>
      {/* custome cursor dot */}
      <div ref={dotRef} className='fixed top-0 left-0 h-3 w-3 rounded-full bg-primary pointer-events-none z-[9999]'></div>
    </div>
  )
}

export default App
