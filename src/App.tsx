import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import Creative from './pages/Creative'
import ProjectDetail from './pages/ProjectDetail'
import './App.css'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  useEffect(() => {
    const btns = document.querySelectorAll<HTMLElement>('.btn')
    btns.forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect()
        const x = ((e as MouseEvent).clientX - r.left - r.width / 2) * 0.12
        const y = ((e as MouseEvent).clientY - r.top - r.height / 2) * 0.12
        btn.style.transform = `translate(${x}px, ${y}px)`
      })
      btn.addEventListener('mouseleave', () => { btn.style.transform = '' })
      btn.addEventListener('click', (e) => {
        const r = btn.getBoundingClientRect()
        const ripple = document.createElement('span')
        ripple.className = 'ripple'
        ripple.style.left = (e as MouseEvent).clientX - r.left + 'px'
        ripple.style.top = (e as MouseEvent).clientY - r.top + 'px'
        ripple.style.width = '20px'
        ripple.style.height = '20px'
        btn.appendChild(ripple)
        setTimeout(() => ripple.remove(), 700)
      })
    })
  }, [])

  return (
    <>
      <ScrollToTop />
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/creative" element={<Creative />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
