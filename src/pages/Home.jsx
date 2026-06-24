import React from 'react'
import Navbar from '../components/Navbar'
import HeroSection from '../sections/HeroSection'
import HowWeWork from '../sections/HowWeWork'
import Priorities from '../sections/Priorities'
import Gallery from '../sections/Gallery'
import Footer from '../components/Footer'
import FeaturedStories from '../sections/FeaturedStories'
import ByTheNumbers from '../sections/ByTheNumbers'

const Home = () => {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <HowWeWork />
      <Priorities />
      <FeaturedStories />
      <ByTheNumbers />
      <Gallery />
      <Footer />
    </div>
  )
}

export default Home