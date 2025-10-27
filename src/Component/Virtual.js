import React, { useEffect } from 'react'
import virtualImg from '../assets/virtualImg.png';

import AOS from 'aos';
import 'aos/dist/aos.css'

const Virtual = () => {

  useEffect(()=>{
      AOS.init({
        duration:2000
      })
  },[])
  return ( 
   <section className='virtual'>
                <div data-aos="flip-up" className='virtualBox'>
                        <h1>Virtual - Cum - Reality</h1>
                        <p>The best part of NVC is that we will have virtual stores on the game 
map in a few slots. It can either be a franchise or a new startup. 
This virtual store feature allows you to order the item in real time
 using their website.
</p>

<img src={virtualImg} alt="" />
                </div>
   </section>
  )
}

export default Virtual