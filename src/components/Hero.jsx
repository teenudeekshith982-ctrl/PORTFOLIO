import React from 'react'
import { TypeAnimation } from 'react-type-animation'

function Hero() {
  return (
    <div className='relative w-[60%] h-screen text-white flex flex-col justify-center'>

      <h1 className='absolute top-[25%] font-bold text-4xl leading-snug tracking-wide'>
        💫 Hi, I'm{' '}
        <TypeAnimation
          sequence={[
            'Teenu Deekshith 👩‍💻',
            5000,
            '',
            2000,
          ]}
          speed={60}
          deletionSpeed={40}
          repeat={Infinity}
          wrapper="span"
          className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500"
        />
      </h1>

      <div className=' flex flex-col gap-2 text-xl font-semibold text-slate-300  ml-4 animate-fade-in'>
        <h3>🚀 <span className='text-white'>A passionate Frontend Developer</span> & 🔍 DSA Explorer</h3>
        <h3>🎯 Turning ideas into interactive, responsive, and <span className='text-pink-400'>beautiful UIs</span></h3>
        <h3>💻 On a mission to <span className='text-emerald-400'>learn, build, and grow</span> — one line of code at a time!</h3>
        <h3>📍 Based in India | ☕ Fueled by <span className='text-yellow-400'>curiosity & coffee</span></h3>
      </div>

    </div>
  )
}

export default Hero
