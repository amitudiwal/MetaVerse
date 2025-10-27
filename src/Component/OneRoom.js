import React,{useEffect} from 'react'
import oneroom from '../assets/oneroom.png'
import AOS from 'aos';
import 'aos/dist/aos.css'
const OneRoom = () => {


useEffect(()=>{
AOS.init({duration:2000})
},[])

  return (
    <section className='oneRoom'>

      <div className='oneroomCard' data-aos='flip-left' >
      <div className='oneroomHeading'>
                    <h1>Own. Create. Monetize. Earn. Play All Under One Roof</h1>
                                    </div>

                                    <div className="oneroomButton">
            <h6>Sign up NVC today !</h6>
          </div>

          <img src={oneroom} alt="" />
      </div>
                
    </section>
  )
}

export default OneRoom