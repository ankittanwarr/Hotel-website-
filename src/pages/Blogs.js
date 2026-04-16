import React from 'react'
import '../style/Blogs.css'
import img3 from '../images/blog1.webp'
import img2 from '../images/blog2.webp'
import img1 from '../images/blog3.webp'
import img4 from '../images/blog4.webp'
import img5 from '../images/room1.webp'
import img6 from '../images/room2.webp'
import img7 from '../images/room3.webp'
import img8 from '../images/room4.webp'
import img9 from '../images/room5.webp'
export default function Blogs() {
  return (
    <div>
      <div className='mt-5 pt-5'>
        <div className='container-fluid pt-3 '>
          <div className='row'>
            <div className='col-lg-3 col-md-6 col-12'>
              <div className='blog-main'>
                <img src={img1} className='img-fluid'></img>
                <div className='blog-text'>
                  <h4>Welcome to Hotel lel...</h4>
                  <p>Welcome to Hotel Lella Place, where comfort, elegance, and warm hospitality come together to create a memorable stay. Our hotel is designed to offer a peaceful and welcoming environment for every guest..</p>
                  <p><a href='#'>Read More<i className="fa-solid fa-arrow-right-long"></i></a></p>
                </div>
              </div>
            </div>
            <div className='col-lg-3 col-md-6 col-12'>
              <div className='blog-main'>
                <img src={img5} className='img-fluid'></img>
                <div className='blog-text'>
                  <h4>Comfortable Rooms De...</h4>
                  <p>At Hotel Lella Place, hospitality goes beyond service. We focus on creating a calm and relaxing experience that makes every guest feel welcome and cared for.Our staff is dedicated to providing courteo..</p>
                  <p><a href='#'>Read More<i className="fa-solid fa-arrow-right-long"></i></a></p>

                </div>
              </div>
            </div>
            <div className='col-lg-3 col-md-6 col-12'>
              <div className='blog-main'>
                <img src={img3} className='img-fluid'></img>
                <div className='blog-text'>
                  <h4>A Perfect Stay for C...</h4>
                  <p>Welcome to Hotel Lella Place, where comfort, elegance, and warm hospitality come together to create a memorable stay. Our hotel is designed to offer a peaceful and welcoming environment for every guest..</p>
                  <p><a href='#'>Read More<i className="fa-solid fa-arrow-right-long"></i></a></p>

                </div>
              </div>
            </div>
            <div className='col-lg-3 col-md-6 col-12'>
              <div className='blog-main'>
                <img src={img4} className='img-fluid'></img>
                <div className='blog-text'>
                  <h4>An Ideal Choice for....</h4>
                  <p>Whether you are staying for one night or several days, Hotel Lella Place offers comfort that suits both short and long stays. Our rooms are spacious, clean, and designed for convenience.Guests staying...And visited the rooms</p>
                  <p><a href='#'>Read More<i className="fa-solid fa-arrow-right-long"></i></a></p>

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='container-fluid my-4'>
        <div className='row'>
          <div className='col-lg-3 col-md-6 col-12'>
            <div className='blog-main'>
              <img src={img6} className='img-fluid'></img>
              <div className='blog-text'>
                <h4>Where Comfort Meets...</h4>
                <p>Hotel Lella Place blends comfort with elegant design to create a refined stay experience. Our interiors are thoughtfully styled to provide a modern yet cozy feel.Every detail is carefully managed to e...</p>
                <p><a href='#'>Read More<i className="fa-solid fa-arrow-right-long"></i></a></p>

              </div>
            </div>
          </div>
          <div className='col-lg-3 col-md-6 col-12'>
            <div className='blog-main'>
              <img src={img7} className='img-fluid'></img>
              <div className='blog-text'>
                <h4>Ideal Hotel for Busi...</h4>
                <p>Hotel Lella Place is a preferred choice for business travelers seeking comfort and convenience. Our rooms provide a quiet and comfortable space to relax or work after a busy day.With easy accessibilit...</p>
                <p><a href='#'>Read More<i className="fa-solid fa-arrow-right-long"></i></a></p>

              </div>
            </div>
          </div>
          <div className='col-lg-3 col-md-6 col-12'>
            <div className='blog-main'>
              <img src={img8} className='img-fluid'></img>
              <div className='blog-text'>
                <h4>A Perfect Stay for C...</h4>
                <p>Our rooms at Hotel Lella Place are carefully designed to provide maximum comfort and relaxation. Each room features cozy bedding, elegant interiors, and a calm environment that helps you unwind after....</p>
                <p><a href='#'>Read More<i className="fa-solid fa-arrow-right-long"></i></a></p>

              </div>
            </div>
          </div>
          <div className='col-lg-3 col-md-6 col-12'>
            <div className='blog-main'>
              <img src={img9} className='img-fluid'></img>
              <div className='blog-text'>
                <h4>Your Trusted Hotel f...</h4>
                <p>Hotel Lella Place is known for offering reliable comfort and quality service to every guest. Our goal is to ensure that each visitor leaves with a pleasant and satisfying experience.With comfortable r and Thank you ...</p>
                <p><a href='#'>Read More<i className="fa-solid fa-arrow-right-long"></i></a></p>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
