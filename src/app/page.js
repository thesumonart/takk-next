import React from 'react'
import Header from "@/components/home/header"
import Hero from '@/components/home/hero'
import BringSmile from '@/components/home/bringsmile'
import StoryOfTheDay from '@/components/home/storyoftheday'
import JoinCommunities from '@/components/home/joincommunities'

const page = () => {
  return (
    <div>
      <Header/>
      <Hero/>
      <BringSmile/>
      <StoryOfTheDay/>
      <JoinCommunities/>


      
    </div>
  )
}

export default page
