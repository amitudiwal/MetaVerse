import React, { useEffect } from 'react'
import mall from '../assets/mall.png'


import AOS from 'aos';
import 'aos/dist/aos.css'

const Mall = () => {

  useEffect(()=>{
      AOS.init({
        duration:2000
      })
  },[])
  return ( 
    <section className='mall'>
        
            <div  className='mallImg'>
                <img data-aos="zoom-in-down" src={mall} width={600} height={500} alt="" />

                <div className='mallHeading'>
             <h1 data-aos='fade-up' > Giving Life to Your Fantasy World</h1>  
                </div>

                <div className='mallPara'>
                    <p data-aos='fade-up' >NVC is meticulously crafted to give life to your imaginary world that you dream of every night. Catch a glimpse of the diverse entertainment zones available on the platform. </p>
                </div>
            </div>
    </section>
  ) 
}

export default Mall