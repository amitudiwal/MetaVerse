import React,{useEffect} from 'react'
import banner from '../assets/banner.png'
import logo from '../assets/newlogo.png'
import {motion,useViewportScroll,useCycle } from 'framer-motion';
import { Link } from 'react-router-dom';

import AOS from 'aos';
import 'aos/dist/aos.css'
import Nvc from './Nvc';

const Home = () => {

useEffect(()=>{
    AOS.init({
      duration:1000
    })
},[])
  const [hidden, setHidden] = React.useState(false);
  const { scrollY } = useViewportScroll();
  const [animation, cycleAnimation] = useCycle("animationOne", "animationTwo");

  useEffect(() => {
    setTimeout(() => {
      cycleAnimation();
    }, 2000);
  }, []);

  /** this onUpdate function will be called in the `scrollY.onChange` callback **/
  function update() {
    if (scrollY?.current < scrollY?.prev) {
      setHidden(false);
      console.log("visible");
    } else if (scrollY?.current > 100 && scrollY?.current > scrollY?.prev) {
      setHidden(true);
      console.log("hidden");
    }
  }

  /** update the onChange callback to call for `update()` **/
  React.useEffect(() => {
    return scrollY.onChange(() => update());
  });

    /** add this const **/
    const variants = {
      /** this is the "visible" key and it's respective style object **/
      visible: { opacity: 1, y: 1 },
      /** this is the "hidden" key and it's respective style object **/
      hidden: { opacity: 0, y: -25 }
    };
  return (
   <>

<motion.nav class="navbar navbar-expand-lg navbar-light menu"

 /** the variants object needs to be passed into the motion component **/
 variants={variants}
 /** it's right here that we match our boolean state with these variant keys **/
 animate={hidden ? "hidden" : "visible"}

 transition={{ ease: [0.1, 0.25, 0.3, 1], duration: 0.6 }}

>
<img class="navbar-brand" style={{
   position: "absolute",
   left: "-27rem",
   top: "0rem"
    }} href="#" src={logo} ></img>
  <div class="container-fluid">

    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        <li class="nav-item">
          <a class="nav-link " aria-current="page" style={{color:"white"}}  href="/">Home</a>
          

           {/* <Link to={'/'}>Home</Link> */}
        </li>
        <li class="nav-item">
          <a class="nav-link" style={{color:"white"}} href="/nvc">NVC</a>
          {/* <Link to={'/nvc'}>NVC</Link> */}
        </li>
        <li class="nav-item">
          <a class="nav-link" style={{color:"white"}} href="/plots">PLOTS</a>
          {/* <Link to={'/plot'}>Plot</Link> */}
        </li>
        <li class="nav-item">
          <a class="nav-link" style={{color:"white"}} href="#">Roadmap</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" style={{color:"white"}} href="#">Contact</a>
        </li>
      
     
      </ul>
  
    </div>
  </div>
</motion.nav>

   <section className='main'>

   <motion.div className="connectButton"

   
 /** the variants object needs to be passed into the motion component **/
 variants={variants}
 /** it's right here that we match our boolean state with these variant keys **/
 animate={hidden ? "hidden" : "visible"}

 transition={{ ease: [0.1, 0.25, 0.3, 1], duration: 0.6 }}
     whileHover={{ scale: 1.5 }}
     whileTap={{ scale: 0.9 }}
   >
  <h6>connect</h6> 

</motion.div>
    <motion.div className='content1'
    // data-aos='fade-out'
        initial={{ opacity: 0, x: '-100vh' }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ type: 'spring', delay: 0 }}
    >
    <h1 style={{fontSize:"3.5rem",fontWeight:"bolder"}}>The Next Big Thing in the  Metaverse</h1>
    </motion.div>
    <motion.div className='paraContent'
       initial={{ opacity: 0, x: '-100vh' }}
       animate={{ opacity: 1, x: 0 }}
       transition={{ type: 'spring', duration: 1 }}
    >
        <h6>NUGENVERSE has rolled out its 1/9 different environment to give you an out-of-the-world immersive. Vegas City is our first phase!</h6>
    </motion.div>

    <motion.div className='banner'

initial={{ opacity: 0, x: '100vh' ,scale: 0}}
animate={{ opacity: 1, x: 0,rotate: 360, scale: 1,  x: 100,
  y: 100, }}
transition={{ type: 'spring', duration: 1,  stiffness: 260,
damping: 20 }}

  // initial={{ scale: 0 }}
  // animate={{ rotate: 360, scale: 1,  x: 100,
  //   y: 100, }}
  // transition={{
  //   type: "spring",
  //   stiffness: 260,
  //   damping: 20
  // }}


  // variants={BannerVariants} animate={animation}
    >
        <img src={banner} height={569} width={540} alt="" />
    </motion.div>

    <div className="whitePaper">
        <h6>whitePaper</h6>
</div>
   </section>

   </>
  )
}

export default Home