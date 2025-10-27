import React, { useEffect } from 'react'
import about1 from '../assets/about1.png'
import about2 from '../assets/about2.png'
import about3 from '../assets/about3.png'
import about4 from '../assets/about4.png'
import {motion} from 'framer-motion'
import AOS from 'aos';
import 'aos/dist/aos.css'

const AboutNvc = () => {

  useEffect(()=>{
    AOS.init({duration:2000})
  })
  return (
   <section className='aboutNvc'>
            <div className='nugenabout'>
               <h1
                  
               
               >What's Special About NVC ?</h1> 
               <div className='aboutPara'
                // whileHover={{ scale: 1.2, rotate: 90 }}
                // whileTap={{
                //   scale: 0.8,
                //   rotate: -90,
                //   borderRadius: "100%"
                // }}
                // whileHover={{ scale: 1.5 }}
                // whileTap={{ scale: 0.9 }}
               >
               <p>NUGENVERSE Vegas City is one of the early adopters of metaverse that strives to provide you with a world-class immersive virtual world experience. We also bring in the cutting-edge technology of NFTs to make your time, efforts, and content lucrative</p>
               </div>

               <div data-aos="zoom-in-left" className='allBox'>
                <div className='boxpart1'>
                <div className='box1_1'
                  // whileHover={{ scale: 1.5 }}
                  // whileTap={{ scale: 0.9 }}
                >
                        <img src={about1} alt="" />
                        <h2>01</h2>
                        <p>Purchase a plot and conceive your own brand-new ecosystem.</p>
                    </div>
                    <div className='box1_1'
                 
                    >
                    <img src={about2} alt="" /> 
                    <h2>02</h2>
                    <div className='textabout'>
                    <p>Get access to plethora of entertainment zones like Casino Games.</p>
                    </div>
                      
                    </div>
                </div>
                <div className='boxpart2'>
                <div className='box2_2'>
                <img src={about3} alt="" />
                <h2>03</h2>
                    <p>Interactive and impressive user interface.</p>
                    </div>
                    <div className='box2_2'>
                    <img src={about4} alt="" />
                    <h2>04</h2>
                    <p>Gain free access to rewards and airdrops.</p>
                    </div>
                </div>
              
               </div>
             
            </div>
            
   </section>
  )
}

export default AboutNvc