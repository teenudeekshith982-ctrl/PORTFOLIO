import { Routes, Route } from 'react-router-dom'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Connect from './components/Connect'
import Home from './components/Home'

function App() {
  return (
    
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/connect" element={<Connect />} />
      </Routes>
    
  )
}

export default App
