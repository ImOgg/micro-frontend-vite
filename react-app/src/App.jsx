import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom'
import Home from './components/Home'
import About from './components/About'
import './App.css'

function Navigation() {
  const location = useLocation()
  
  return (
    <header className="react-header">
      <h2>⚛️ React 18 + Vite 應用</h2>
      <nav className="react-nav">
        <Link 
          to="/react" 
          className={location.pathname === '/react' ? 'active' : ''}
        >
          首頁
        </Link>
        <Link 
          to="/react/about"
          className={location.pathname === '/react/about' ? 'active' : ''}
        >
          關於
        </Link>
      </nav>
    </header>
  )
}

function App() {
  return (
    <div className="react-container">
      <Router basename="/react">
        <Navigation />
        <main className="react-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
      </Router>
    </div>
  )
}

export default App
