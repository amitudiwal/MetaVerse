import React from 'react'
import nugenverse from "../assets/nugenVerse.png";
import nugenverse1 from "../assets/nugenVerse1.png";
import {motion} from 'framer-motion';


import AOS from 'aos';
import 'aos/dist/aos.css'

const Nugenverse = () => {
  AOS.init({
    duration: 2000
  });
  // const styles = { 
  //   bounce: {
  //     animation: 'x 1s',
  //     animationName: Radium.keyframes(bounce, 'bounce')
  //   }
  // }
  return (
    <section  className='nugenverse'>
        <div className='heading'>
            <h1>Diverse Worlds in NUGENVERSE</h1>
        </div>

<div data-aos='fade-up' className='allCards'>
<div  className='card1'


>
            <img width={540} height={304} src={nugenverse} alt="" />
            <div  className='content'>
                <h3 >Vegas city</h3>
                <p>NUGENVERSE will roll out a virtual Vegas city where users can shop, play, party, live, date, and what else? An ideal metaverse to create, experience, and monetize their content and applications to earn a splendid passive income.
</p>
            </div>
        </div>
        <div  className='card2 ' 
        
        >
            <img width={540} height={304} src={nugenverse1} alt="" />
            <div className='content'>
            <h3>Water World</h3>
            <p>From kids to adults, everyone is a big fan of adventure theme parks, aren’t you? NUGENVERSE will meticulously create a Water World where you can have fun and experience amusement rides by simply sitting at the comfort of your home.
</p>
                </div>
            
        </div>
</div>
 
    </section>
  )
}

export default Nugenverse