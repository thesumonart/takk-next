"use client"

import React, { useState, useEffect, useRef } from 'react'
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
  const [isAnimating, setIsAnimating] = useState(false);
  const slideRef = useRef(null);

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlideIndex((prevIndex) => (prevIndex + 1) % slides.length);
  };

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlideIndex((prevIndex) => (prevIndex - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Reset animation flag after transition
  useEffect(() => {
    const handleTransitionEnd = () => setIsAnimating(false);
    const slideEl = slideRef.current;
    if (slideEl) slideEl.addEventListener('transitionend', handleTransitionEnd);
    return () => {
      if (slideEl) slideEl.removeEventListener('transitionend', handleTransitionEnd);
    }
  }, []);

  return (
    <main className="mb-[60px] md:mb-[80px] lg:mb-[100px] overflow-hidden">
      {/* Slider Container */}
      <div className="relative w-full overflow-hidden">
        <div
          ref={slideRef}
          className="flex transition-transform duration-700 ease-in-out h-full"
          style={{ transform: `translateX(-${currentSlideIndex * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <section
              key={index}
              className="w-full flex-shrink-0 h-full relative py-12 sm:py-16 md:py-20 lg:py-32 px-4 sm:px-6 lg:px-16 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.heroImage})` }}
            >
              <div className="container mx-auto relative z-20">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
                  {/* Left Content */}
                  <div className="space-y-6 sm:space-y-8">
                    <div className="mt-6 sm:mt-10 md:mt-[70px]">
                      <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-[64px] font-helvetica font-bold text-white leading-tight mb-4 max-w-full xl:w-[895px]">
                        {slide.heroTitle}
                      </h1>
                      <div className="w-24 sm:w-40 md:w-56 xl:w-[600px] h-1 bg-[#FFBA49] mb-6 sm:mb-8"></div>
                      <p className="text-sm sm:text-base md:text-lg lg:text-[24px] leading-relaxed text-white/90 font-palatino font-normal max-w-full md:max-w-[500px] xl:max-w-[600px]">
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

                  {/* Right Content */}
                  <div className="flex justify-center lg:justify-end">
                    <Card className="relative w-full max-w-xs sm:max-w-sm md:max-w-md xl:w-[433px] h-auto md:h-[188px] lg:mt-[120px] xl:mt-[195px] border-none bg-white/10 backdrop-blur-[64px] p-2 rounded-2xl shadow-2xl">
                      <div className="flex flex-col sm:flex-row items-center gap-4">
                        <div className="relative w-[120px] h-[120px] sm:w-[150px] sm:h-[150px] md:w-[172px] md:h-[172px] rounded-lg overflow-hidden flex-shrink-0">
                          <img src={slide.cardImage} alt="Card" className="object-cover w-full h-full" />
                        </div>
                        <div className="flex-1 text-center sm:text-left">
                          <h3 className="text-white mt-4 sm:mt-0 font-helvetica font-bold text-base sm:text-lg leading-tight max-w-[200px] mx-auto sm:mx-0">
                            {slide.cardTitle}
                          </h3>
                        </div>
                      </div>

                      {/* Arrows */}
                     <div className="flex justify-center sm:justify-end gap-2 mt-4 sm:-mt-[63px]">
  <div className="flex items-center bg-white rounded-full overflow-hidden shadow-md">
    <button
      onClick={handlePrev}
      className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center text-[#088E56] transition hover:bg-gray-100 group"
    >
      <HiOutlineArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 transform transition-transform duration-300 ease-out group-hover:-translate-x-1" />
    </button>

    <div className="w-px h-full bg-gray-300" />

    <button
      onClick={handleNext}
      className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center text-[#088E56] transition hover:bg-gray-100 group"
    >
      <HiOutlineArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transform transition-transform duration-300 ease-out group-hover:translate-x-1" />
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
