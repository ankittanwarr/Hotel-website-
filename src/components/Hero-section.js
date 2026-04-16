import React from 'react'
import img2 from '../images/room1.webp'
import img3 from '../images/room2.webp'
import img4 from '../images/room3.webp'
import img5 from '../images/room4.webp'
import img6 from '../images/blog1.webp'
import img7 from '../images/blog2.webp'
import img8 from '../images/blog3.webp'
import img9 from '../images/blog4.webp'
import '../style/Hero-section.css'
export default function Hero() {
    return (
        <div>
            <h2 className='text-center my-5 latest-hero'>Latest Blogs</h2>
            <div className='hero-main'>
                <div className='container'>
                    <div className='row'>
                        <div id="blogCarousel" className="carousel slide" data-bs-ride="carousel" data-bs-interval="2000">
                            <div className="carousel-inner">
                                {/*********************************************************8  Slide 1 */}
                                <div className="carousel-item active ">
                                    <div className="row">
                                        <div className='col-lg-3 col-md-6 col-12'>
                                            <div className='hero'>
                                                <img src={img2} className='Hero-img img-fluid' />
                                                <div className='text-form'>
                                                    <h5>Welcome Hotel Lella Palace</h5>
                                                    <p>Welcome to Hotel Lella Place, where comfort, elegance, and warm hospitality come together to create a memorable stay. Ou...</p>
                                                    <p className='know-btn'><a href='#'>Know More</a></p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className='col-lg-3 col-md-6 col-12'>
                                            <div className='hero'>
                                                <img src={img3} className='Hero-img img-fluid' />
                                                <div className='text-form'>
                                                    <h5>Comfortable Rooms Designe...</h5>
                                                    <p>Our rooms at Hotel Lella Place are carefully designed to provide maximum comfort and relaxation. Each room features cozy....</p>
                                                    <p className='know-btn'><a href='#'>Know More</a></p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className='col-lg-3 col-md-6 col-12'>
                                            <div className='hero'>
                                                <img src={img4} className='Hero-img img-fluid' />
                                                <div className='text-form'>
                                                    <h5>A Perfect Stay for Couple...</h5>
                                                    <p>Hotel Lella Place offers an ideal stay option for couples and families looking for comfort and privacy. Our rooms provid..</p>
                                                    <p className='know-btn'><a href='#'>Know More</a></p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className='col-lg-3 col-md-6 col-12'>
                                            <div className='hero'>
                                                <img src={img5} className='Hero-img img-fluid' />
                                                <div className='text-form'>
                                                    <h5>Experience Peaceful and R...</h5>
                                                    <p>At Hotel Lella Place, hospitality goes beyond service. We focus on creating a calm and relaxing experience that makes ev...</p>
                                                    <p className='know-btn'><a href='#'>Know More</a></p>
                                                </div>
                                            </div>
                                        </div>

                                    </div>
                                </div>

                                {/* Slide 2 ****************************************************************/}
                                <div className="carousel-item">
                                    <div className="row">
                                        <div className='col-lg-3 col-md-6 col-12'>
                                            <div className='hero'>
                                                <img src={img6} className='Hero-img img-fluid' />
                                                <div className='text-form'>
                                                    <h5>Ideal Hotel for Business...</h5>
                                                    <p>Hotel Lella Place is a preferred choice for business travelers seeking comfort and  Our rooms provide a quie...</p>
                                                    <p className='know-btn'><a href='#'>Know More</a></p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className='col-lg-3 col-md-6 col-12'>
                                            <div className='hero'>
                                                <img src={img7} className='Hero-img img-fluid' />
                                                <div className='text-form'>
                                                    <h5>Clean, Hygienic, and Well...</h5>
                                                    <p>Cleanliness is one of the highest priorities at Hotel Lella Place. Our rooms and common areas are regularly cleaned and...</p>
                                                    <p className='know-btn'><a href='#'>Know More</a></p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className='col-lg-3 col-md-6 col-12'>
                                            <div className='hero'>
                                                <img src={img8} className='Hero-img img-fluid' />
                                                <div className='text-form'>
                                                    <h5>Comfort That Feels Like H...</h5>
                                                    <p>Hotel Lella Place offers a warm and homely atmosphere that makes guests feel comfortable from the moment they arrive. Ou...</p>
                                                    <p className='know-btn'><a href='#'>Know More</a></p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className='col-lg-3 col-md-6 col-12'>
                                            <div className='hero'>
                                                <img src={img9} className='Hero-img img-fluid' />
                                                <div className='text-form'>
                                                    <h5>An Ideal Choice for Short...</h5>
                                                    <p>Whether you are staying for one night or several days, Hotel Lella Place offers comfort that suits both short and long s...</p>
                                                    <p className='know-btn'><a href='#'>Know More</a></p>
                                                </div>
                                            </div>
                                        </div>

                                    </div>
                                </div>

                            </div>

                            <button className="carousel-control-prev text-dark" type="button" data-bs-target="#blogCarousel" data-bs-slide="prev">
                                <span className="carousel-control-prev-icon "></span>
                            </button>

                            <button className="carousel-control-next" type="button" data-bs-target="#blogCarousel" data-bs-slide="next">
                                <span className="carousel-control-next-icon"></span>
                            </button>
                        </div>

                    </div>
                </div>
            </div>
            <div className='premium-heading'>     
                       <h2 className='text-center my-5'>Premium Amenities</h2>
            </div>
            <div className='container'>
                <div className='row'>
                    <div className='col-lg-2 col-6'>
                        <div className=' premium text-center'>
                            <i className="fa-solid fa-wifi"></i>
                            <p>Free Wifi</p>
                        </div>
                    </div>
                    <div className='col-lg-2 col-6'>
                        <div className=' premium text-center'>
                            <i className="fas fa-desktop"></i>
                            <p>Easy Booking</p>
                        </div>
                    </div>
                    <div className='col-lg-2 col-6'>
                        <div className=' premium text-center'>
                            <i className="fas fa-utensils"></i>
                            <p>Restaurant</p>
                        </div>
                    </div>
                    <div className='col-lg-2 col-6'>
                        <div className=' premium text-center'>
                            <i className="fas fa-concierge-bell"></i>
                            <p>24*7 Service</p>
                        </div>
                    </div>
                    <div className='col-lg-2 col-6'>
                        <div className=' premium text-center'>
                            <i className="fas fa-spa"></i>
                            <p>Beauty & Health</p>
                        </div>
                    </div>
                    <div className='col-lg-2 col-6'>
                        <div className=' premium text-center'>
                            <i className="fas fa-headset"></i>
                            <p>Help & Support</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className='text-center my-5'>
                <h2 className='my-3'>Our Gallery</h2>
                <div className='container'>
                    <p>Experience the elegance and luxury of Hotel Lella Place</p>
                    <button className='view-more'>View More</button>
                    <div className='gallery-images d-flex justify-content-center my-5'>
                        <div className='row'>
                            <div className='col-lg-3'>
                                <div className='overlap'>
                                    <img src={img6}>
                                    </img>
                                </div>
                                <p>Romantic Room For a Special Moment</p>
                            </div>
                            <div className='col-lg-3'>
                                <img src={img7}></img>
                                <p>Take a virtual tour of our hotel an...</p>
                            </div>
                            <div className='col-lg-3'>
                                <img src={img8}></img>
                                <p>Grand Entrance</p>
                            </div>
                            <div className='col-lg-3'>
                                <img src={img9}></img>
                                <p>Romantic Rooms for Special Moments</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
