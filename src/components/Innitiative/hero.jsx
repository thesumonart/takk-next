"use client"
import React from "react"
import { Button } from "@/components/ui/button"
import { LuCircleArrowRight } from "react-icons/lu"

const Hero = () => {
  const slide = {
    heroImage: "/inihero.png",
    heroTitle: "Our Initiatives, Your Impact",
    heroText:
      "From home visits to emotional support, we stand beside our elders — offering care that uplifts and empowers.",
    cardImage: "/herocardimg.svg",
    cardTitle: "Be the Reason Someone Feels Cared For Today",
  }

  return (
    <main className=" overflow-hidden">
      <section
        className="w-full relative py-16 px-4 md:py-24 lg:py-32 bg-cover bg-center"
        style={{ backgroundImage: `url(${slide.heroImage})` }}
      >
        {/* Semi-transparent blur overlay */}
        <div className="absolute inset-y-0 left-0 w-1/2 backdrop-blur-[10px] bg-[#ff484805]"></div>
        
        {/* Main content container */}
        <div className="container mx-auto px-4 lg:px-16 relative z-20">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
            {/* Left Content with text */}
            <div className="relative z-10">
              <div className="space-y-8">
                <div className="mt-[70px]">
                  <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[64px] font-helvetica font-bold text-white leading-tight mb-4 w-full xl:w-[810px]">
                    {slide.heroTitle}
                  </h1>
                  <div className="w-55 md:w-80 xl:w-[600px] h-1 bg-[#FFBA49] mb-8"></div>
                  <p className="text-base sm:text-lg md:text-xl lg:text-[24px] leading-relaxed text-white font-palatino font-normal max-w-full">
                    {slide.heroText}
                  </p>
                </div>
                <Button className="bg-[#088E56] hover:bg-green-700 font-helvetica font-medium text-white px-8 py-6 text-lg rounded-full inline-flex items-center gap-3 transition-all duration-300 hover:scale-105">
                  Donate
                  <LuCircleArrowRight className="w-5 h-5" />
                </Button>
              </div>
            </div>
            
            {/* Empty column for alignment */}
            <div></div>
            
          </div>
        </div>
      </section>
    </main>
  )
}

export default Hero;