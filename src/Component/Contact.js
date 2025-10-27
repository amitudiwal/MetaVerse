import React, { useEffect } from 'react'
import launchsvg from '../assets/launchsvg.png';
import logo from '../assets/newlogo.png'
import twitter from '../assets/twitter.png'
import arrow from '../assets/arrow.png'
import sign from '../assets/sign.png'
import vector from '../assets/vector.png'
import svector from '../assets/svector.png'
import AOS from 'aos';
import 'aos/dist/aos.css'

const Contact = () => {

  useEffect(()=>{
      AOS.init({
        duration:2000
      })
  },[])
  return (
   <section className='contact'>
            <div data-aos="fade-down-right" className='contactus'>
                        <div className='contactHeading'>
                          <h1>CONTACT US</h1>
                        </div>
                        <div className='contactpara'>
                        <h2>For more Queries</h2>
                        </div>
                        <div className='contactline'>
                     <p>Your email address will not be published. Required fields are marked *</p>
                 

                     <div className='form'>
                    <p>Your name</p>
                    <input type="" name="" value="" placeholder='Enter Your Name' />
                    <p>Your email</p>
                    <input type="" name="" value="" placeholder='Enter Your Email' />
                    <p>Your Comment</p>
                    <textarea placeholder='Tell us  about the project you want' rows="4" cols="50"></textarea>

                    <div className='formSubmit'>
                        <h6>Send</h6>
                    </div>
                 
                    </div>

                        </div>

                        <hr/>

                 

            </div>


                <div data-aos="zoom-out-left" className='launch'>
                    <h1>Launch on Nugenverse</h1>
                    <p>Full support in project incubation</p>

                    <div className='launchButton'>
                        <h6>Launch Now</h6>
                    </div>
                    <img src={launchsvg} alt="" />
                </div>
        
                    <div className='footer'>
                        <img src={logo} alt="" />
                        <div className='footericons'>
                        <img src={twitter} alt="" />
                            <img src={arrow} alt="" />
                            <img src={sign} alt="" />
                            <img src={vector} alt="" />
                            <img src={svector} alt="" />
                         
                        </div>

                        <div className='footerDiv'>
                            <div className='footercontent'>
                              <h3>Contact us</h3>
                              <p>Address</p>
                              <h5>Coimbator</h5>
                              <p>Phone</p>
                              <h5>+91 7894567894</h5>
                              <p>Email</p>
                              <h5>info@shamlatech.com</h5>
                            </div>
                            <div className='footercontent'>
                              <h3>Support</h3>
                              <p>Team of us</p>
                              <p>Privacy</p>
                              <p>Help center</p>
                              <p>Contact</p>
                            </div>
                            <div className='footercontent'>
                              <h3>Quick Link</h3>
                              <p>Home</p>
                              <p>NVC</p>
                              <p>Plots</p>
                              <p>Roadmap</p>
                              
                            </div>
                            
                
                        </div>
                    
                        <h4>Copyright © 2022. Designed by ShamlaTech</h4>


                    </div>

   </section>
  )
}

export default Contact