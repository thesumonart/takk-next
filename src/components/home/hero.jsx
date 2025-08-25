"use client";

import React, { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { LuCircleArrowRight } from "react-icons/lu";
import { HiOutlineArrowLeft, HiOutlineArrowRight } from "react-icons/hi";
import HeroSliderNavigator from "./heroSliderNavigator";

const Hero = () => {
  const slides = [
    {
      heroImage: "/slide-1-bg.webp",
      heroTitle: "Every Senior Deserves Dignity and Compassion",
      heroText:
        "From home visits to emotional support, we stand beside our elders — offering care that uplifts and empowers.",
    },
    {
      heroImage: "/slide-2-bg.webp",
      heroTitle: "Be the Reason Someone Feels Cared For Today",
      heroText:
        "From home visits to emotional support, we stand beside our elders — offering care that uplifts and empowers.",
    },
  ];

  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const slideRef = useRef(null);

  // Calculate the next slide index for the fixed card
  const nextSlideIndex = (currentSlideIndex + 1) % slides.length;

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlideIndex((prevIndex) => (prevIndex + 1) % slides.length);
  };

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlideIndex(
      (prevIndex) => (prevIndex - 1 + slides.length) % slides.length,
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  // Reset animation flag after transition with timeout fallback
  useEffect(() => {
    if (isAnimating) {
      const handleTransitionEnd = () => setIsAnimating(false);
      const slideEl = slideRef.current;

      // Add event listener for transitionend
      if (slideEl) {
        slideEl.addEventListener("transitionend", handleTransitionEnd);
      }

      // Fallback timeout to ensure animation state is reset
      const timeoutId = setTimeout(() => {
        setIsAnimating(false);
      }, 700); // Match the transition duration

      return () => {
        if (slideEl) {
          slideEl.removeEventListener("transitionend", handleTransitionEnd);
        }
        clearTimeout(timeoutId);
      };
    }
  }, [isAnimating]);

  return (
    <main className="relative mb-[60px] overflow-hidden md:mb-[80px] lg:mb-[100px]">
      {/* Slider Container */}

      <div className="relative w-full overflow-hidden">
        <div
          ref={slideRef}
          className="relative flex h-full transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentSlideIndex * 100}%)` }}
        >
          {slides.map((slide, index) => (
            // px-4 py-12 !pb-56 sm:px-6 sm:py-16 md:py-20 lg:h-[900px] lg:px-16 lg:py-32
            <div
              key={index}
              className="relative flex h-[600px] w-full flex-shrink-0 overflow-hidden bg-cover bg-center px-4 sm:h-[700px] md:px-8 lg:h-[900px] lg:px-12 xl:px-16"
              style={{ backgroundImage: `url(${slide.heroImage})` }}
            >
              <div className="absolute inset-0 z-10 bg-linear-180 from-black/0 to-black/50" />
              <div className="container_fluid relative z-20 flex">
                <div className="mt-auto mb-48 flex flex-col items-start gap-8 sm:mb-64 md:mb-72 lg:gap-14 xl:mb-24">
                  {/* Contents */}
                  <div className="space-y-6 sm:space-y-8">
                    <div className="mt-6 sm:mt-10 md:mt-[70px]">
                      <h1 className="font-helvetica mb-4 max-w-full text-2xl leading-tight font-bold text-white sm:text-3xl md:text-5xl lg:text-[64px] xl:w-[895px]">
                        {slide.heroTitle}
                      </h1>

                      <p className="font-palatino relative max-w-full pt-6 text-base font-normal text-white/90 sm:text-base md:max-w-[500px] md:text-lg lg:text-2xl xl:max-w-[600px]">
                        <span className="absolute top-0 right-0 h-1 w-[120%] bg-[#FFBA49]" />
                        {slide.heroText}
                      </p>
                    </div>
                    <Button className="font-helvetica group hover:bg-Green-100 relative inline-flex w-fit cursor-pointer flex-col items-center gap-1 rounded-full bg-[#088E56] px-6 py-3 text-base font-medium text-white transition-all duration-300 sm:px-8 sm:py-4 sm:text-lg md:w-[140px] md:py-6">
                      <div className="flex items-center gap-3">
                        <div>
                          <span className="underline">D</span>onate
                        </div>
                        <LuCircleArrowRight className="h-5 w-5 transform transition-transform duration-300 ease-out group-hover:translate-x-2 group-active:translate-x-3" />
                      </div>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Fixed Card - Positioned absolutely - Shows NEXT slide content */}
        <HeroSliderNavigator
          handlePrev={handlePrev}
          handleNext={handleNext}
          slides={slides}
          nextSlideIndex={nextSlideIndex}
          isAnimating={isAnimating}
          className="absolute right-1/2 bottom-10 translate-x-1/2 sm:right-12 sm:bottom-12 sm:translate-x-0 lg:right-16 lg:bottom-24"
        />
      </div>
    </main>
  );
};

export default Hero;
