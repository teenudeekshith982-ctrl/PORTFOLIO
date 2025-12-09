import React from 'react'
import { Mail, Github, Linkedin, Instagram, Handshake } from 'lucide-react'

function Connect() {
  return (
    <div className="w-full min-h-screen bg-[#0f0f0f] text-white px-6 py-10" id="connect">
      <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
        <Handshake className="text-pink-400" />
        Connect With Me
      </h2>

      <p className="text-slate-300 text-lg mb-6">
        I'd love to connect! Whether it’s a project, opportunity, or just to say hi — my inbox is always open.
      </p>

      <div className="flex flex-col md:flex-row gap-6 text-lg">
        <a
          href="https://mail.google.com/mail/?view=cm&to=teenudeekshith982@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 hover:text-pink-400 transition"
        >
        <Mail className="text-pink-400" />
        Send Email
        </a>


        <a
          href="https://github.com/teenudeekshith"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 hover:text-pink-400 transition"
        >
          <Github className="text-pink-400" />
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/teenu-deekshith-a0017330a/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 hover:text-pink-400 transition"
        >
          <Linkedin className="text-pink-400" />
          LinkedIn
        </a>

        <a
          href="https://www.instagram.com/teenudeekshith/?__pwa=1"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 hover:text-pink-400 transition"
        >
          <Instagram className="text-pink-400" />
          Instagram
        </a>
      </div>
    </div>
  )
}

export default Connect
