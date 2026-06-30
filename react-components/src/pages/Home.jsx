import React from 'react'
import HeroSection from '../components/Home/HeroSection'
import Featured from '../components/Home/Featured'
import About from '../components/Home/About'
import Services from '../components/Home/Services'
import Sales from '../components/Home/Sales'
import Footer from '../components/Home/Footer'

const Home = () => {
  return (
    <div>
      <HeroSection />
      <Featured/>
      <About/>
      <Services/>
      <Sales/>
      <Footer/>
      
    </div>
  )
}

export default Home