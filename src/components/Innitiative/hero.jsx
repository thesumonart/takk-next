"use client"
import React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { LuCircleArrowRight } from "react-icons/lu"

const Hero = () => {
  const slide = {
    heroImage: "/inihero.png",
    heroTitle: "Active Initiatives",
    heroText:
      "From home visits to emotional support, we stand beside our elders — offering care that uplifts and empowers.",
    cardImage: "/herocardimg.svg",
    cardTitle: "Be the Reason Someone Feels Cared For Today",
  }

  return (
    <main className="overflow-hidden">
      <section
        className="w-full relative py-16 px-4 md:py-24 lg:py-32 bg-cover bg-center"
        style={{ backgroundImage: `url(${slide.heroImage})` }}
      >
        {/* Semi-transparent blur overlay */}
        <div className="absolute inset-y-0 left-0 w-1/2 backdrop-blur-[10px] bg-[rgba(0,0,0,0.02)]"></div>
        
        {/* Main content container */}
        <div className="container mx-auto px-4 lg:px-16 relative z-20">
          {/* Breadcrumb component - Added here */}
          <div className="absolute -top-20 left-16 flex items-center text-white text-base z-30">
            <Link href="/" className="hover:underline transition-all duration-300">
              <span className=" font-helvetica text-white font-normal opacity-80">Home</span>
            </Link>
            <span className="mx-2 text-white opacity-60">/</span>
            <span className="text-white font-helvetica font-normal opacity-100">Initiative</span>
          </div>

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
                <Button className="relative bg-[#088E56] w-fit md:w-[140px] hover:bg-green-700 font-helvetica font-medium text-white px-6 sm:px-8 py-3 sm:py-4 md:py-6 text-base sm:text-lg rounded-full inline-flex flex-col items-center gap-1 transition-all duration-300 hover:scale-105 group">
                  <div className="flex items-center gap-3">
                    <span>Donate</span>
                    <LuCircleArrowRight className="w-5 h-5 transform transition-transform duration-300 ease-out group-hover:translate-x-2 group-active:translate-x-3" />
                  </div>
                  {/* Vector line under the text */}
                  <img className="w-4 h-px -ml-[70px] -mt-1.5 object-cover" src="/vector-1.svg" alt="Vector" />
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

export default Hero