import { FolderKanban, Handshake, MonitorSmartphone } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div className="bg-[#0f0f0f]">
      <div className="max-w-screen-xl mx-auto px-4 py-4 flex justify-center items-center gap-9 text-white ">

        <Link to="/projects" className="flex items-center gap-2 text-xl hover:text-amber-300 transition duration-300 cursor-pointer">
          <FolderKanban className="text-amber-400" />
          <h2>Projects</h2>
        </Link>

        <Link to="/skills" className="flex items-center gap-2 text-xl hover:text-blue-400 transition duration-300 cursor-pointer">
          <MonitorSmartphone className="text-cyan-400" />
          <h2>Skills</h2>
        </Link>

        <Link to="/connect" className="flex items-center gap-2 text-xl hover:text-pink-400 transition duration-300 cursor-pointer">
          <Handshake className="text-pink-400" />
          <h2>Connect</h2>
        </Link>

      </div>
    </div>
  )
}

export default Navbar
