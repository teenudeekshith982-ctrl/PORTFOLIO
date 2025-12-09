import React, { useEffect, useState } from 'react';
import { FolderKanban } from 'lucide-react';

function Projects() {
  const [repos, setRepos] = useState([]);

  useEffect(() => {
    fetch('https://api.github.com/users/teenudeekshith/repos')
      .then(res => res.json())
      .then(data => {
        const filtered = data.filter(repo => !repo.fork && !repo.private);
        setRepos(filtered);
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="w-full h-screen bg-[#0f0f0f] text-white py-10 px-6" id="projects">
      <div className="text-3xl font-bold flex items-center gap-2 mb-6">
        <FolderKanban className="text-amber-400" />
        <h2>Projects</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {repos.map((repo) => (
          <div key={repo.id} className="border border-slate-700 p-4 rounded-xl hover:shadow-md transition">
            <h3 className="text-xl font-semibold text-cyan-400">{repo.name}</h3>
            <p className="text-sm text-slate-300 mb-2">
              {repo.description || 'No description provided.'}
            </p>
            <div className="flex gap-4 text-sm">
              <a href={repo.html_url} target="_blank" className="text-blue-400 hover:underline">
                GitHub
              </a>
              {repo.homepage && (
                <a href={repo.homepage} target="_blank" className="text-green-400 hover:underline">
                  Live Demo
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
