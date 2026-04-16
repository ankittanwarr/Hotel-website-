import React from 'react'
import img2 from '../images/room1.webp'
import '../style/Home.css'
import Hero from '../components/Hero-section'
export default function Home() {
    return (
        <div >
            <div className='container-fluid'>
                <div className='row p-0'>
                    <div className='col-lg-12 col-md-12 col-12 p-0'>
                        <div id="carouselExampleIndicators" className="carousel slide bg-dark" data-bs-ride="carousel" data-bs-pause="1500">
                            <div className="carousel-indicators">
                                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
                                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
                            </div>
                            <div className="carousel-inner">
                                <div className="carousel-item active">
                                    <img src={img2} className="d-block w-100 images" alt="..." />
                                    <div className="custom-text">
                                        <h2>Welcome to Hotel Lella</h2>
                                        <p>Spacious • Beautifully Designed Rooms • Modern Amenities</p>                                        <button className='custom-btn'>Book Now</button>
                                    </div>

                                </div>
                                <div className="carousel-item">
                                    <img src={img2} className="d-block w-100 images " alt="..." />
                                    <div className='custom-text'>
                                        <h2>Enjoy Your Day in Hotel Lella</h2>
                                        <p>Discover of premium rooms and suites designed for your comfort and relaxation.</p>
                                        <button className='custom-btn'>Make Order</button>
                                    </div>
                                </div>
                                <div className="carousel-item">
                                    <img src={img2} className="d-block w-100 images" alt="..." />
                                    <div className="custom-text">
                                        <h2>Thank You for Visiting Hotel Lella</h2>                                    </div>
                                </div>
                            </div>
                            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
                                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                                <span className="visually-hidden">Previous</span>
                            </button>
                            <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
                                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                                <span className="visually-hidden">Next</span>
                            </button>
                        </div>
                    </div>
                </div>

            </div>
            <Hero></Hero>
        </div>
    )
}
