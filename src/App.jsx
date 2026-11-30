import { lazy, Suspense } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar.jsx'
import AmbientBackground from './components/AmbientBackground/AmbientBackground.jsx'
import { useTheme } from './hooks/useTheme.js'
import { useReveal } from './hooks/useReveal.js'
import './App.css'

const Home = lazy(() => import('./pages/Home.jsx'))
const Projects = lazy(() => import('./pages/Projects.jsx'))
const Resume = lazy(() => import('./pages/Resume.jsx'))
const Certificates = lazy(() => import('./pages/Certificates.jsx'))
const Play = lazy(() => import('./pages/Play.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))

function App() {
  const { theme, toggleTheme } = useTheme()
  const { pathname } = useLocation()
  useReveal()

  return (
    <>
      <AmbientBackground />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main key={pathname} className="route-view">
        <Suspense fallback={<div className="route-loading" aria-hidden="true" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/certificates" element={<Certificates />} />
            <Route path="/play" element={<Play />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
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
