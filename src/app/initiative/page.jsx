import React from 'react'
import Header from '@/components/Innitiative/header'
import Hero from '@/components/Innitiative/hero'
import StatSection from '@/components/Innitiative/statsection'
import Active from "@/components/Innitiative/active"
import Footer from '@/components/Innitiative/footer'

const page = () => {
  return (
    <div>
      <Header/>
      <Hero/>
      <StatSection/>
      <Active/>
      <Footer/>
    </div>
  )
}

export default page
