// import { Routes, Route,Navigate,Switch, Router } from "react-router-dom";
// import { BrowserRouter as Router, Routes, Route, Link,Switch } from "react-router-dom";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css';
import Navbar from './Component/Navbar';
import Home from './Component/Home';
import Nvc from './Component/Nvc';
import Plot from './Component/Plot';
import Nugenverse from './Component/Nugenverse';
import AboutNvc from './Component/AboutNvc';
import OneRoom from './Component/OneRoom';
import Mall from './Component/Mall';
import GameZone from './Component/GameZone';
import Virtual from './Component/Virtual';
import Roadmap from './Component/Roadmap';
import Contact from './Component/Contact';
import Footer from './Component/Footer';
import { BrowserRouter as Router, Switch, Route, Link } from 'react-router-dom';
// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   Link,
//   Outlet
// } from "react-router-dom";

function App() {
  return (
  <>
    {/* <Router>
        
         
          <Switch>
              <Route  path='/' component={<Home />} />
              <Route path='/nvc' component={<Nvc />} />
              <Route path='/plot' component={Plot} />
          </Switch>
       
      </Router> */}

   {/* <Navbar />  */}
   <Home />
  <Nvc />
  <Plot /> 
  <Nugenverse />
  <AboutNvc />
  <OneRoom />
  <Mall />
  <GameZone />
  <Virtual />
  <Roadmap />
 
  <Contact />
  {/* <Footer /> */}
  
  </>
  );
}

export default App;
