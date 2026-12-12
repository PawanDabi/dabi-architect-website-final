import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import ScrollToTop from './components/ScrollToTop'
import Preloader from './components/Preloader'
import { setPreloaderDone } from './lib/preloader'
import Home from './pages/Home'
import Services from './pages/Services'
import About from './pages/About'
import ProjectsPage from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import ProjectPictures from './pages/ProjectPictures'
import Contact from './pages/Contact'

// Placeholder pages — will be built one by one
function Placeholder({ title }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(48px, 8vw, 100px)', fontWeight: 400 }}>
        {title}
      </h1>
    </div>
  )
}

export default function App() {
  const [navReady, setNavReady] = useState(false)

  return (
    <>
      <ScrollToTop />
      <Preloader onDone={setPreloaderDone} onExitComplete={() => setNavReady(true)} />
      {navReady && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/project" element={<ProjectDetail />} />
        <Route path="/project-pictures" element={<ProjectPictures />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
      <CustomCursor />
    </>
  )
}
