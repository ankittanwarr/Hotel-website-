import React from 'react'
import '../style/About.css'
import img1 from '../images/about-section.webp'
import img2 from '../images/about-section-2.webp'

export default function About() {
  return (
    <div>
      <div className='container'>
        <div className='my-5 pt-5'>
          <div className='row'>
            <div className='col-lg-6 '>
              <div className='image-section'>
                <img className='img-fluid' src={img1}></img>
              </div>
            </div>
            <div className='col-lg-6'>
              <div className='text-section my-5'>
                <h4>Welcome to  Hotel Lella pradise</h4>
                <p> <span>Hotel Lella Place</span> is a thoughtfully designed hospitality destination where comfort, convenience, and genuine service come together. Strategically located for easy access to business centers, local attractions, and transport hubs, our hotel offers an ideal stay for both leisure and corporate travelers.</p>
                <p>
                  With modern facilities, well-appointed rooms, and a warm atmosphere, we focus on delivering a seamless experience that allows our guests to relax, recharge, and feel truly welcomed throughout their stay.</p> </div>
            </div>

          </div>
        </div>
      </div>
      <div className='history'>
        <div className='container'>
          <div className='row'>
            <div className='col-lg-6'>
              <div className='image-section-2'>
                <img src={img2} className='img-fluid'></img>
              </div>
            </div>
            <div className='col-lg-6'>
              <div className='text-section-2'>
                <p className='hotel-name'>Hotel Lella Place</p>
                <h1>Our History</h1>
                <p>Hotel Kiran Palace was established with a clear purpose—to create a space where guests experience comfort, care, and consistency at every step. From its inception, the hotel has been guided by a commitment to quality service and a deep understanding of guest needs.
                </p>
                <p>Over the years, we have evolved into a trusted hospitality name, known for our reliable service standards, peaceful environment, and attention to detail. Each room, facility, and service is designed to offer functionality, comfort, and a sense of ease.</p>
                <p>
                  What truly defines Hotel Kiran Palace is our people. Our dedicated team believes in personalized hospitality, ensuring every guest feels valued and well cared for. This philosophy has helped us build long-lasting relationships with our guests and a reputation rooted in trust.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <section className='about-stats'>
        <div className='container'>
          <div className='row'>
            <div className='col-md-3 col-6'>
              <h3>5,000+</h3>
              <p>Over 5,000 satisfied guests who trust our hospitality</p>
            </div>
            <div className='col-md-3 col-6'>
              <h3>10+</h3>
              <p>10+ years of consistent service excellence</p>
            </div>
            <div className='col-md-3 col-6'>
              <h3>4.5★</h3>
              <p>Highly rated with an average guest satisfaction score of 4.5★</p>
            </div>
            <div className='col-md-3 col-6'>
              <h3>24/7</h3>
              <p>24/7 guest support to ensure comfort at all times</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
} 
