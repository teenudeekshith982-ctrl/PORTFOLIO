import React from 'react'
import { MonitorSmartphone, Code2, DatabaseZap } from 'lucide-react'

function Skills() {
  const skills = [
    {
      category: 'Frontend',
      icon: <MonitorSmartphone className="text-cyan-400 w-6 h-6" />,
      items: ['React.js', 'Tailwind CSS', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
    },
    {
      category: 'Backend',
      icon: <Code2 className="text-yellow-400 w-6 h-6" />,
      items: ['Node.js', 'Express.js', 'Django', 'JWT Auth', 'REST APIs'],
    },
    {
      category: 'Database & Tools',
      icon: <DatabaseZap className="text-pink-400 w-6 h-6" />,
      items: ['MySQL', 'MongoDB', 'Firebase', 'Git', 'GitHub', 'Postman'],
    },
  ]

  return (
    <div className="w-full h-screen bg-black text-white px-6 py-10" id="skills">
      <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
        <MonitorSmartphone className="text-cyan-400" />
        Skills
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {skills.map((skill, index) => (
          <div key={index} className="border border-slate-700 rounded-xl p-5 bg-[#111] hover:bg-[#1a1a1a] transition">
            <div className="flex items-center gap-3 mb-4 text-xl font-semibold">
              {skill.icon}
              {skill.category}
            </div>
            <ul className="list-disc list-inside text-slate-300 space-y-1">
              {skill.items.map((item, idx) => (
                <li key={idx} className="hover:text-white transition">{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Skills
