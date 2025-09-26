/*
  File: App.jsx
  Student: Ulises Arcentales
  Student ID: 301142094
  Date: 2025-09-25
  Description: Main application file with navigation, logo, and routing setup.
*/

import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/AboutPage'
import Projects from './pages/Projects'
import Services from './pages/Services'
import Contact from './pages/Contact'
import logo from './assets/logo.png'

// Navigation Bar

function App() {
  return (
    <div>
      <nav className="topnav">
        <div className="nav-left">
          <h1>UA Portfolio</h1>
        </div>

        <div className="nav-center">
          <img src={logo} alt="UA Logo" className="logo" />
        </div>

        <div className="nav-right">
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
      </nav>

        

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
