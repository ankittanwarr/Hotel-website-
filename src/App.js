import React from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Footer from './components/Footer'
import Contact from './pages/Contact'
import Blogs from './pages/Blogs'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'

import { BrowserRouter, Link, Routes, Route, } from 'react-router-dom'
export default function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/blogs" element={<Blogs></Blogs>} />
          <Route path="/contact" element={<Contact></Contact>} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/terms" element={<Terms />} />
        </Routes>
      </BrowserRouter>
      <BrowserRouter>
        <Footer>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/about" element={<Blogs></Blogs>} />
          </Routes>
        </Footer>
      </BrowserRouter>
    </div>
  )
}
