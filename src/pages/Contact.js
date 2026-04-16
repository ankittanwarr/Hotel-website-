import React from 'react'
import '../style/Contact.css'
export default function Contact() {
  return (
    <div>
      <div className='contact-card mt-5 pt-5'>
        <div className='container'>
          <div className='text-center'>
            <h2>Get in Touch</h2>
            <p>At Hotel Kiran Place, we're all about crafting moments that you'll cherish forever. If there's anything we can do to make your stay even better, don't hesitate to share your thoughts with us. Your happiness is our top priority and we're here to ensure your experience is nothing short of extraordinary.</p>
          </div>
          <p className='coloring'>By submitting this form, you consent to share your personal information with us to service your request and for communication purposes. We do not sell your data to third parties.</p>
          <div className='row'>
            <div className='col-lg-6 my-2'>
              <label>Name *</label> <br></br>
              <input placeholder='Enter Full Name'></input>
            </div>
            <div className='col-lg-6 my-2'>
              <label>Email *</label>
              <input placeholder='your.email@exapmle.com'></input>
            </div>
            <div className='col-lg-6 my-2'>
              <label>Phone *</label> <br></br>
              <input placeholder='Enter Full Name'></input>
            </div>
            <div className='col-lg-6 my-2'>
              <label>Room Types *</label>
              <input placeholder='Enter Room Type'></input>
            </div>
            <div className='col-lg-6 my-2'>
              <label>Check In *</label>
              <input type='date'></input>
            </div>
            <div className='col-lg-6 my-2'>
              <label>Check Out *</label>
              <input type='date'></input>
            </div>
            <div className='col-lg-12 my-2'>
              <label>Message / Comments *</label> <br></br>
              <textarea rows="5" cols="100" placeholder='Share your feedback or suggestion with us... '></textarea>
            </div>
            <div className="col-lg-12">
              <div className="checkbox">
                <input type="checkbox" id="agree" />
                <label htmlFor="agree" className="ms-2">
                  I have read and agree to the <span>Privacy Policy</span> and <span>Terms & Condition</span>
                </label>
              </div>
            </div>
            <div className='button'>
              <button>Submit</button>
            </div>
          </div>
        </div>

      </div>

      <div className='container'>
        <div className='row'>
          <div className='col-lg-4'>
           <div className='contact-box'>
             <h3>Manager</h3>
            <p>Phone:</p>
            <h6>+91 7574**3000</h6>
            <p>Email:</p>
            <p><a href='#'>info@hotellellapalace.com</a></p>
           </div>
          </div>
          <div className='col-lg-4'>
           <div className='contact-box'>
             <h3>Hotel</h3>
            <p>Phone:</p>
            <h6>+91 75**300076</h6>
            <p>Email:</p>
            <p><a href='#'>hotellellapalace@gmail.con</a></p>
           </div>
          </div>
          <div className='col-lg-4'>
           <div className='contact-box'>
             <h3>Recepition</h3>
            <p>Phone:</p>
            <h6>+91 7574**3000</h6>
            <p>Email:</p>
            <p><a href='#'>support@hotellellapalace.com</a></p>
           </div>
          </div>
        </div>
      </div>
    </div>

  )
}
