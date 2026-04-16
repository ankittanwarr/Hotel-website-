import React from 'react'
import '../style/Navbar.css'
import img1 from '../images/logo.png'
import { Link } from 'react-router-dom'
import About from '../pages/About'
export default function Navbar() {
  return (
    <div>
      <nav className="navbar navbar-expand-lg  p-0 fixed-top">
        <div className="container">
          <a className="navbar-brand text-light" href="#"><img src={img1} className='logo-img'></img>Hotel Lella</a>
          <button className="navbar-toggler navbar-light " type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav mx-auto gap-3 mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link active" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link active" to="/about">About</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link active" to="/contact">Contact</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link active" to="/blogs">Blog</Link>
              </li>
              <li className="nav-item dropdown">
                <Link className="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  More
                </Link>
                <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                  <li><Link className="dropdown-item" to="/terms">Term and Condition</Link></li>
                  <li>
                    <Link className="dropdown-item" to="/privacy">
                      Privacy Policy
                    </Link>
                  </li>          
                </ul>
              </li>
            </ul>
            <div className='button'>
              <button className="btn">Book Your Stay</button>
            </div>
          </div>
        </div>
      </nav>
    </div>
  )
}
