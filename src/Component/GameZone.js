import React, { useEffect } from 'react'
// import gamezone from '../assets/gamezonebg.png'
import gamezoneimg from '../assets/gamezoneimg.png'
import gameplaysvg from '../assets/gamsplaysvg.png';


import AOS from 'aos';
import 'aos/dist/aos.css'

const GameZone = () => {

    useEffect(()=>{
      AOS.init({
        duration:3000
      })
    },[])


  return (
   <section className='gamezone'>
      <div className='gameContent'>
        <h1 data-aos="flip-right">Game zone</h1>
          <div className='gamezoneHead'>
              <div data-aos="flip-right" className='gamezonehead1'>
                  <h2>Casino</h2>
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam at nunc non ligula suscipit tincidunt at sit amet nunc.</p>
              </div>
              <div data-aos="flip-right" className='gamezonehead1'>
                  <h2>City Punk Run</h2>
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam at nunc non ligula suscipit tincidunt at sit amet nunc.</p>
              </div>
              <div data-aos="flip-right" className='gamezonehead1'>
                  <h2>Car Race</h2>
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam at nunc non ligula suscipit tincidunt at sit amet nunc.</p>
              </div>
          </div>

          <div  data-aos="zoom-out" className='gamezoneimg'>
            <img src={gamezoneimg} alt="" />
           

          </div>

          <div className='gamezonesvg'>
            
          <img src={gameplaysvg} alt="" />
          </div>
      </div> 


        <div className='membership'>
          <div className='membershipHeading'>
              <h1>GOLD MEMBERSHIP</h1>
              <p>Gold Membership is a privileged pass that you can have in NVC. 
It is a one-time purchase that provides you with the following perks.
</p>
          </div>
        </div>


      <div data-aos='fade-down' className='membershipBox'>
              <div className='box1'>
                <div className='memberbox1'>
                  <p>A car NFT will be given as a gift that can be all over our metaverse.</p>
                </div>
              </div> 
              <div className='box1'>
              <div className='memberbox1'>
                  <p>Increased backpack storage.</p>
                  </div>
              </div>
              <div className='box1'>
              <div className='memberbox1'>
                  <p>A discount of 10% on the purchase of any event tickets.</p>
                  </div>
              </div>
              <div className='box1'>
              <div className='memberbox1'>
                  <p>A delicious pack of chocolates.</p>
                  </div>
              </div>

              <div className='membershipButton'>
             <h6>Buy Now</h6>
              </div>
      </div>
      
        

   </section>
  )
}
// width: 1920px;
// height: 728px
export default GameZone