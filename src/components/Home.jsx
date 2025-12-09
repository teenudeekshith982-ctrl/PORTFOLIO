import React from 'react'
import profile_pic from '../assets/profile_pic.jpg'
import Navbar from './Navbar'
import Hero from './Hero'
function Home() {
  return (
    <div className='w-full h-full bg-[#0f0f0f] relative w-[40%] h-screen flex flex-col  items-center'>
      <Navbar/>
        <div className='flex items-center justify-center gap-10'>
            <img  className='w-60 h-60 object-cover rounded-full border-4 border-white' src={profile_pic}></img>
            <Hero/>
        </div>
        
      
    </div>
  )
}

export default Home