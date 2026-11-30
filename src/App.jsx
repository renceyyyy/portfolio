import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar.jsx'
import { useTheme } from './hooks/useTheme.js'
import { useReveal } from './hooks/useReveal.js'
import Home from './pages/Home.jsx'
import Projects from './pages/Projects.jsx'
import Resume from './pages/Resume.jsx'
import Certificates from './pages/Certificates.jsx'
import Contact from './pages/Contact.jsx'
import './App.css'

function App() {
  const { theme, toggleTheme } = useTheme()
  useReveal()

  return (
    <>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/certificates" element={<Certificates />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <div className="site-footer__inner">
          <span>© {new Date().getFullYear()} Laurence James S. Balon</span>
          <span className="site-footer__links">
            <a href="https://github.com/renceyyyy" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="mailto:laurence2314balon@gmail.com">Email</a>
          </span>
        </div>
      </footer>
    </>
  )
}

export default App
