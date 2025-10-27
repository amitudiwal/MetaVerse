import React, { useEffect } from 'react'
import downarrow from '../assets/downarrow.png'

import AOS from 'aos';
import 'aos/dist/aos.css'

const Roadmap = () => {

    useEffect(()=>{
      AOS.init({duration:1000})
    },[])

  return (
  <section className='roadmap'>
          <div className='roadmapHeading'>
       <h1>Your Journey in NVC</h1>
       <p>NUGENVERSE Vegas City is one of the early adopters of metaverse that strives to provide you with a world-class immersive virtual world experience. We also bring in the cutting-edge technology of NFTs to make your time, efforts, and content lucrative</p>
          </div>

          <div className='timeline1'>
            <div data-aos="fade-up-right" className='tdiv1'>
              <p>01</p>
              <h6>You must complete the login through your wallet and e-mail.</h6>
            </div>

            <div className='arrow1'>
              <img src={downarrow} alt="" />
            </div>
            <div data-aos="fade-up-left" className='tdiv2'>
            <p>02</p>
            <h6>Select gender, Avatar, or even make your own Avatar and dress it up to make it lit.</h6>
            </div>
            <div className='arrow2'>
              <img src={downarrow} alt="" />
            </div>
            <div data-aos="fade-up-right" className='tdiv3'>
            <p>03</p>
            <h6>Arrive at a Hub area, basically a spawning point.</h6>
            </div>
            <div className='arrow3'>
              <img src={downarrow} alt="" />
            </div>
            <div data-aos="fade-up-left" className='tdiv4'>
            <p>04</p>
            <h6>You will gain some game resources which will be useful to achieve any progress.</h6>
            </div>
            <div className='arrow4'>
              <img src={downarrow} alt="" />
            </div>
          </div>
          <div className='timeline2'>
          <div data-aos="fade-up-right" className='tdiv5'>
          <p>05</p>
              <h6>You must complete the login through your wallet and e-mail.</h6>
              </div>
              <div className='arrow5'>
              <img src={downarrow} alt="" />
            </div>
          <div data-aos="fade-up-left" className='tdiv6'>
          <p>06</p>
              <h6>You must complete the login through your wallet and e-mail.</h6>
              </div>
              <div className='arrow6'>
              <img src={downarrow} alt="" />
            </div>
          <div data-aos="fade-up-right" className='tdiv7'>
          <p>07</p>
              <h6>You must complete the login through your wallet and e-mail.</h6>
              </div>
              <div className='arrow7'>
              <img src={downarrow} alt="" />
            </div>
          </div>
  </section>
  )
}

export default Roadmap