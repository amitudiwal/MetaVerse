import React,{useEffect} from "react";
import plotImg1 from '../assets/plotImg1.png'
import plotImg2 from '../assets/plotImg2.png'
import plotImg3 from '../assets/plotImg3.png'
import plotImg4 from '../assets/plotImg4.png'
import {motion} from 'framer-motion';

import AOS from 'aos';
import 'aos/dist/aos.css'

const Plot = () => {

  useEffect(()=>{
    AOS.init({duration:2000})
},[])
  return (
    <>
      <section className="plot">
        <div className="plotcontent">
          <motion.h1
                initial={{ opacity: 0, x: '-100vh' }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ type: 'spring', duration: 1 }}
          >Plot Variants</motion.h1>
          <motion.div className="plotButton"
                initial={{ opacity: 0, x: '100vh' }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ type: 'spring', duration: 1 }}
          >
            <h6>Get Your Land</h6>
          </motion.div>

          <div className="mainPlotDiv">
          <div className="plotDiv"
              data-aos='zoom-out-up'
          // initial={{ opacity: 0, x: '-100vh' }}
          // animate={{ opacity: 1, x: 0 }}
          // transition={{ type: 'spring', duration: 1 }}
          >
            <h6>Basic</h6>
            <img src={plotImg1} alt="" />
               <h5>Plot Name</h5>
               <h4>No. of Plots</h4>
               <h3>Caption</h3>
               <h2>16X16 meters</h2>
               <h1>5495</h1>
               <p>A plot to create a Small Game</p>
               
          </div>
          <div className="plotDiv"
           data-aos='zoom-out-up'
            //  initial={{ opacity: 0, x: '100vh' }}
            //  animate={{ opacity: 1, x: 0 }}
            //  transition={{ type: 'spring', duration: 1 }}
          >
          <h6>Medium</h6>
            <img src={plotImg2} alt="" />
            <h5>Plot Name</h5>
            <h4>No. of Plots</h4>
            <h3>Caption</h3>
            <h2>32X32 meters</h2>
            <h1>2495</h1>
            <p>A plot to create a Shop</p>
          </div>
          <div className="plotDiv"
           data-aos='zoom-out-up'
            //  initial={{ opacity: 0, x: '-100vh' }}
            //  animate={{ opacity: 1, x: 0 }}
            //  transition={{ type: 'spring', duration: 1 }}
          >
          <h6>Large</h6>
            <img src={plotImg3} alt="" />
            <h5>Plot Name</h5>
            <h4>No. of Plots</h4>
            <h3>Caption</h3>
            <h2>64X64 meters</h2>
            <h1>1295</h1>
            <p>A plot to create a Shopping Mall</p>
          </div>
          <div className="plotDiv"
           data-aos='zoom-out-up'
            //  initial={{ opacity: 0, x: '100vh' }}
            //  animate={{ opacity: 1, x: 0 }}
            //  transition={{ type: 'spring', duration: 1 }}
          >
          <h6>Epic</h6>
            <img src={plotImg4} alt="" />
            <h5>Plot Name</h5>
            <h4>No. of Plots</h4>
            <h3>Caption</h3>
            <h2>128X128 meters</h2>
            <h1>695</h1>
            <p>A plot to create a Shopping Mall</p>
          </div>
          </div>
         
        </div>
      </section>
    </>
  );
};

export default Plot;
