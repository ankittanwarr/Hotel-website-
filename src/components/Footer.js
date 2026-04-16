import React from 'react'
import img1 from '../images/logo.png'
import '../style/Footer.css'
import About from '../pages/About.js'
import { Link } from 'react-router-dom'
export default function Footer() {
    return (
        <div>
            <div className='footer'>
                <div className='container'>
                    <div className='row'>
                        <div className='col-lg-3 col-6'>
                            <h5 className=' footer-logo'><img src={img1}></img>Hotel Lella</h5>
                            <p>Experience the pinnacle of luxury and hospitality in the heart of India. Where royal heritage meets modern elegance.</p>
                            <h6>Subcribe For Latest Update</h6>
                            <div className=' footer-btn d-flex'>
                                <input placeholder='Enter Your Email' ></input>
                                <button className='btn btn-light'>Subcribe</button>
                            </div>
                        </div>
                        <div className='col-lg-3 col-6'>
                            <h5 className=' footer-logo'>Quicks Links</h5>
                            <div className='footer-link'>
                                <p>
                                    <Link to='/'>Home</Link>

                                </p>
                                <p>
                                    <Link to='/about'>About</Link>
                                </p>
                                <p>
                                    <Link to='/'>Service</Link>
                                </p>
                                <p>
                                    <Link to='/'>Blog</Link>
                                </p>
                            </div>
                        </div>
                        <div className='col-lg-3 col-12'>
                            <h5 className=' footer-logo'>Support Center</h5>
                            <div className='footer-link'>
                                <p><a href='#'>FAQs</a></p>
                                <p><a href='#'>Booking Policy</a></p>
                                <p><a href='#'>Cancellation Policy</a></p>
                                <p><a href='#'>Contact</a></p>
                            </div>
                        </div>
                        <div className='col-lg-3 col-12'>
                            <h5 className=' footer-logo'>Get in Touch </h5>
                            <div className='footer-link'>
                                <p><i className="fa-solid fa-location-dot pe-2"></i>Hotel Lella Pradise Near khatipura Puliya ,Jhotwara,Jaipur</p>
                                <p><i className="fa-solid fa-phone pe-2"></i>+91874838638</p>
                                <p><i className="fa-solid fa-envelope pe-2 "></i>infohotellella.com</p>
                                <div className='footer-icon'>
                                    <h5>Hotel Lella</h5>
                                    <div className='footer-icon-i d-flex' >
                                        <p><i className="fa-brands fa-facebook-f"></i></p>
                                        <p><i className="fa-brands fa-instagram"></i></p>
                                        <p><i className="fa-brands fa-linkedin-in"></i></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <hr></hr>
                <div className='container'>
                    <div className='footer-end'>
                        <p>© 2026 Hotel Kiran Palace. All rights reserved.</p>
                        <p className='endd'><span>Privacy Policy</span> | <span>Terms & Conditions</span></p>
                    </div>
                </div>

            </div>
        </div >
    )
}
