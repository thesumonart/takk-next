"use client"
import React, { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

import { LuCircleArrowRight } from "react-icons/lu";
import { HiOutlineArrowLeft, HiOutlineArrowRight } from 'react-icons/hi'


const Hero = () => {
  const slides = [
    {
      heroImage: "/hero.svg",
      heroTitle: "Every Senior Deserves Dignity and Compassion",
      heroText: "From home visits to emotional support, we stand beside our elders — offering care that uplifts and empowers.",
      cardImage: "/herocardimg.svg",
      cardTitle: "Be the Reason Someone Feels Cared For Today"
    },
    {
      heroImage: "/herocardimg.svg",
      heroTitle: "Be the Reason Someone Feels Cared For Today",
      heroText: "From home visits to emotional support, we stand beside our elders — offering care that uplifts and empowers.",
      cardImage: "/hero.svg",
      cardTitle: "Every Senior Deserves Dignity and Compassion"
    },
  ];

  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  const handleNext = () => {
    setCurrentSlideIndex((prevIndex) => (prevIndex + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrentSlideIndex((prevIndex) => (prevIndex - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="mb-[100px] overflow-hidden">
      {/* Slider Container */}
      <div className="relative w-full">
        <div
          className="flex transition-transform duration-700 ease-in-out h-full"
          style={{ transform: `translateX(-${currentSlideIndex * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <section
              key={index}
              className="w-full flex-shrink-0 h-full relative py-16 px-4 md:py-24 lg:py-32 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.heroImage})` }}
            >
              <div className="container mx-auto px-4  lg:px-16 relative z-20">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
                  {/* Left Content */}
                  <div className="space-y-8">
                    <div className="mt-[70px]">
                      <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[64px] font-helvetica font-bold text-white leading-tight mb-4 w-full xl:w-[895px]">
                        {slide.heroTitle}
                      </h1>
                      <div className="w-55 md:w-80 xl:w-[600px] h-1 bg-[#FFBA49] mb-8"></div>
                      <p className="text-base sm:text-lg md:text-xl lg:text-[24px] leading-relaxed text-white/90 font-palatino font-normal max-w-full">
                        {slide.heroText}
                      </p>
                    </div>
                    <Button className="bg-[#088E56] hover:bg-green-700 font-helvetica font-medium text-white px-8 py-6 text-lg rounded-full inline-flex items-center gap-3 transition-all duration-300 hover:scale-105">
                      Donate
                      <LuCircleArrowRight className="w-5 h-5" />
                    </Button>
                  </div>

                  {/* Right Content */}
                  <div className="flex justify-center lg:justify-end">
                    <Card className="relative h-[188px] lg:mt-[195px] border-none bg-white/10 backdrop-blur-[64px] p-2 rounded-2xl shadow-2xl w-full xl:w-[433px]">
                      <div className="flex items-center gap-4">
                        <div className="relative w-[172px] h-[172px] rounded-lg overflow-hidden flex-shrink-0">
                          <img src={slide.cardImage} alt="Card" className="object-cover w-full h-full" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-white -mt-[60px] w-[200px] font-helvetica font-bold text-lg leading-tight">
                            {slide.cardTitle}
                          </h3>
                        </div>
                      </div>

                      {/* Arrows */}
                      <div className="flex justify-end gap-2 -mt-[63px]">
                        <div className="flex items-center bg-white rounded-full overflow-hidden shadow-md">
                          <button onClick={handlePrev} className="w-10 h-10 flex items-center justify-center text-[#088E56] hover:bg-gray-100 transition">
                            <HiOutlineArrowLeft className="w-5 h-5" />
                          </button>
                          <div className="w-px h-full bg-gray-300" />
                          <button onClick={handleNext} className="w-10 h-10 flex items-center justify-center text-[#088E56] hover:bg-gray-100 transition">
                            <HiOutlineArrowRight className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </Card>
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  )
}

export default Hero
