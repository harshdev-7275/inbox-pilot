import React from 'react'
import ParticleBackground from '../components/landingPage/ParticleBackground'
import Hero from '../components/landingPage/Hero'
import ProblemSolution from '../components/landingPage/ProblemSolution'
import Features from '../components/landingPage/Features'
import DemoPreview from '../components/landingPage/DemoPreview'
import Testimonials from '../components/landingPage/Testimonials'
import Pricing from '../components/landingPage/Pricing'
import CTA from '../components/landingPage/CTA'
import Footer from '../components/landingPage/Footer'


const LandingPage = () => {
  return (
    <div className='min-h-screen bg-black text-white relative overflow-x-hidden'>
        <ParticleBackground/>
        <Hero/>
        <ProblemSolution/>
        <Features/>
        <DemoPreview />
      <Testimonials />
      {/* <Pricing /> */}
      <CTA />
      <Footer />
    </div>
  )
}

export default LandingPage