import React, { useEffect } from 'react'
import nvc from "../assets/nvc.png"
import {motion,Variants } from 'framer-motion'

import AOS from 'aos';
import 'aos/dist/aos.css'
// const variants: Variants = {
//   hidden: { opacity: 0 },
//   visible: { opacity: 1 },
//   slideStart: { clipPath: 'inset(0 100% 0 0 round 8px)' },
//   slideEnd: { clipPath: 'inset(0 0% 0 0 round 8px)' },
//  };
const Nvc = () => {
 
    useEffect(()=>{
            AOS.init({duration:2000})
    },[])

  return (
    <section className='nvc'>
        <div className='nvccontent'
      
        data-aos='flip-left'
         > 
            <h3 >What is NVC ?</h3>
        </div>
        <div 
        //  variants={variants}
        //  initial={['hidden', 'slideStart']}
        //  whileInView={['visible', 'slideEnd']}
        //  exit={['hidden', 'slideStart']}
        //  viewport={{ amount: 0.4, once: true }}
        
        // animate={{ x: [50, 150, 50], opacity: 1, scale: 1 }}
        // transition={{
        //     duration: 1,
        //     delay: 0.3,
        //     ease: [0.5, 0.71, 1, 1.5],
        // }}
        // initial={{ opacity: 0, scale: 0.5 }}
        // whileHover={{ scale: 1.2 }}
        className='nvcImg'
        data-aos="flip-right"
        >
            <img src={nvc} alt="" />
        </div>
        <div className='contentnvc'
        data-aos='flip-right'
        //  whileHover={{ scale: 1.2, rotate: 360 }}
        //  whileTap={{
        //    scale: 0.8,
        //    rotate: -90,
        //    borderRadius: "100%"
        //  }}
        // animate={{ x: [50, 150, 50], opacity: 1, scale: 1 }}
        // transition={{
        //     duration: 1,
        //     delay: 0.3,
        //     ease: [0.5, 0.71, 1, 1.5],
        // }}
        // initial={{ opacity: 0, scale: 0.5 }}
        // whileHover={{ scale: 1.2 }}
        > 
        <h5>NUGENVERSE</h5>  <span> NUGENVERSE Vegas City  is a collection of parcels of LAND. This LAND is a finite, traversable, 3D virtual space within NVC that is tokenized into NFT, having its smart contract on the robust X blockchain.
Each LAND is 16 meters by 16 meters, which is categorized as Basic and others as Exclusive.
These LANDs are segmented into parcels that are identified by Cartesian coordinates (X,Y).</span>
        </div>
    </section>
  )
}

export default Nvc