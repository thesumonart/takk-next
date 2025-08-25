"use client";

import { ArrowRightIcon } from "lucide-react";
import { HiOutlineArrowRight, HiOutlineArrowLeft } from "react-icons/hi";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const initiativeData = [
  {
    id: 1,
    title: "Cycling the world from home",
    description:
      "Support our enthusiastic senior cyclists and their ability to cycle around the world",
    author: "Markus Wood",
    image: "/cycling.svg",
    featured: true,
  },
  {
    id: 2,
    title: "A dream day to the beach",
    description: "We too dream of a day out dipping our toe in the sea!",
    author: "Markus Wood",
    image: "/dream.svg",
    featured: false,
  },
  {
    id: 3,
    title: "Kitchen Garden",
    description:
      "Our well-being team has decided to get a kitchen garden in place at our care home.",
    author: "Markus Wood",
    image: "/kitchen.svg",
    featured: false,
  },
];

const SmileSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [visibleCount, setVisibleCount] = useState(3);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const duplicatedInitiatives = [
    ...initiativeData,
    ...initiativeData,
    ...initiativeData,
  ];

  const totalSlides = duplicatedInitiatives.length;
  const originalLength = initiativeData.length;

  // Handle responsive visible images
  useEffect(() => {
    const updateVisibleCount = () => {
      setIsTransitioning(true);

      if (window.innerWidth < 768) {
        setVisibleCount(2);
      } else if (window.innerWidth < 1280) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }

      // Reset transition state after animation completes
      setTimeout(() => setIsTransitioning(false), 300);
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  // Auto-playing logic with proper boundaries
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => {
        const nextSlide = prev + 1;
        // Reset to beginning when reaching the end of second set
        if (nextSlide >= originalLength * 2) {
          return originalLength; // Jump to second set start
        }
        return nextSlide;
      });
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, originalLength]);

  // Initialize to middle set to allow seamless navigation in both directions
  useEffect(() => {
    setCurrentSlide(originalLength);
  }, [originalLength]);

  const goToSlide = (index) => {
    setCurrentSlide(originalLength + (index % originalLength));
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => {
      const nextSlide = prev + 1;
      // Reset to beginning of second set when reaching end
      if (nextSlide >= originalLength * 2) {
        return originalLength;
      }
      return nextSlide;
    });
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => {
      const prevSlide = prev - 1;
      // Jump to end of second set when going before first set
      if (prevSlide < originalLength) {
        return originalLength * 2 - 1;
      }
      return prevSlide;
    });
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  // Calculate the index for the progress bar, resetting for the loop
  const progressIndex = (currentSlide - originalLength) % originalLength;
  const progressPercentage = ((progressIndex + 1) / originalLength) * 100;

  return (
    <div className="container_fluid px-4 md:px-6 lg:px-16">
      <div className="relative flex w-full items-end justify-between self-stretch">
        <div className="relative text-5xl leading-[52.8px] font-normal tracking-[0] text-transparent">
          <span className="font-manrope text-[48px] font-bold text-[#f59700]">
            Bring a Smile.
            <br />
          </span>
          <span className="font-manrope font-normal text-[#131614]">
            Choose an Initiative to Support.
          </span>
        </div>

        <div className="group relative inline-flex cursor-pointer items-center gap-2">
          <div className="relative inline-flex flex-col items-start">
            <Link href="/">
              <div className="font-helvetica relative w-fit text-lg leading-[18px] font-medium whitespace-nowrap text-[#088e56] transition-colors duration-300 group-hover:text-[#065c3d]">
                Show All
              </div>
            </Link>
            <img
              className="relative h-px w-3 object-cover"
              alt="Vector"
              src="/vector-1.svg"
            />
          </div>
          <ArrowRightIcon className="relative h-6 w-6 transform text-[#088e56] transition-transform duration-300 ease-out group-hover:translate-x-2 active:translate-x-3" />
        </div>
      </div>

      <div className="bg-Yellow-100 flex flex-col overflow-hidden rounded-3xl pb-9">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Main Featured Card */}

          <div className="relative z-[1] h-full flex-1 grow overflow-hidden">
            <div className="relative h-full w-full overflow-hidden rounded-none border-0 py-0">
              <div className="relative h-full w-full p-0">
                {/* Photo container with sliding animation */}
                <div className="relative h-full w-full overflow-hidden">
                  <div
                    className="flex h-full transition-transform duration-700 ease-in-out"
                    style={{
                      transform: `translateX(-${currentSlide * 100}%)`,
                    }}
                  >
                    {duplicatedInitiatives.map((initiative, index) => (
                      <div
                        key={index}
                        className="relative h-full w-full flex-shrink-0"
                      >
                        <img
                          className="h-full max-h-[500px] min-h-[500px] w-full object-cover"
                          alt={initiative.title}
                          src={initiative.image}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Content overlay with sliding animation */}
                <div className="absolute bottom-0 left-0 h-full max-h-1/2 w-full overflow-hidden">
                  <div
                    className="flex h-full transition-transform duration-700 ease-in-out"
                    style={{
                      transform: `translateX(-${currentSlide * 100}%)`,
                    }}
                  >
                    {duplicatedInitiatives.map((initiative, index) => (
                      <div
                        key={`content-${index}`}
                        className="flex w-full flex-shrink-0 flex-col items-start gap-2 !bg-[#088E567A] px-6 py-7 text-white backdrop-blur-[80px] transition-colors duration-500 sm:px-8 md:px-10 lg:px-12 2xl:gap-4"
                      >
                        <h2 className="font-helvetica text-2xl leading-snug font-medium sm:text-3xl md:text-4xl lg:text-[40px]">
                          {initiative.title}
                        </h2>
                        <p className="font-palatino text-base sm:text-lg md:text-xl lg:text-[20px]">
                          {initiative.description}
                        </p>
                        <div className="inline-flex items-center gap-3">
                          <img
                            className="h-8 w-8 rounded-full object-cover"
                            alt={initiative.author}
                            src="/markus.svg"
                          />
                          <span className="font-palatino text-xs sm:text-sm md:text-base">
                            {initiative.author}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Featured Card */}

          {/* Small Preview Card */}

          {visibleCount > 1 && (
            <div
              className={`relative z-0 h-full flex-1 grow transform overflow-hidden transition-all duration-500 ease-out ${
                isTransitioning
                  ? "translate-x-8 scale-95 opacity-0"
                  : "translate-x-0 scale-100 opacity-100"
              } `}
            >
              <div
                className="relative grid h-full grid-cols-2 transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(${currentSlide * 0}px)` }}
              >
                {Array.from({ length: visibleCount - 1 }).map((_, offset) => {
                  const previewIndex =
                    (currentSlide + offset + 1) % initiativeData.length;
                  const previewInitiative = initiativeData[previewIndex];
                  return (
                    <div
                      key={`preview-${previewIndex}-${offset}`}
                      className={`animate-in slide-in-from-right-8 fade-in flex h-full transform cursor-pointer flex-col items-start gap-8 border-none bg-transparent py-0 pb-8 shadow-none transition-all duration-700 ease-out`}
                      style={{
                        animationDelay: `${offset * 150}ms`,
                        animationDuration: "600ms",
                        animationFillMode: "both",
                      }}
                      onClick={() => goToSlide(previewIndex)}
                    >
                      <div className="w-full p-0">
                        <div className="overflow-hidden">
                          <img
                            className="h-full min-h-[250px] w-full object-cover transition-all duration-500"
                            alt={previewInitiative.title}
                            src={previewInitiative.image}
                          />
                        </div>
                        <div className="mt-2 flex flex-col items-start gap-2 px-2 lg:mt-8 lg:gap-4 lg:px-8">
                          <h3 className="font-helvetica text-lg transition-all duration-300 lg:text-[32px]">
                            {previewInitiative.title}
                          </h3>
                          <p className="font-palatino text-xs transition-colors duration-300 lg:text-sm">
                            {previewInitiative.description}
                          </p>
                          <div className="inline-flex items-center gap-2 transition-transform duration-300">
                            <img
                              className="h-6 w-6 rounded-full transition-transform duration-300 hover:scale-110"
                              alt={previewInitiative.author}
                              src="/markus.svg"
                            />
                            <span className="font-palatino text-sm text-[#000000b8]">
                              {previewInitiative.author}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Slider Navigation */}
        <div className="relative z-30 flex h-1 w-full items-center gap-8 px-8">
          <div className="relative h-1 flex-1 grow overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full rounded-full bg-[#FFBA49] transition-all duration-500 ease-out"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>

          <div className="relative inline-flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="group h-12 w-12 cursor-pointer rounded-full bg-[#088e560a] text-[#088E56] hover:bg-[#088e5615]"
              onClick={prevSlide}
            >
              <HiOutlineArrowLeft className="h-5 w-5 transform transition-transform duration-300 ease-out group-hover:-translate-x-1" />
            </Button>

            <div className="w-12 text-center text-base">
              {Math.abs(progressIndex) + 1} / {originalLength}
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="group h-12 w-12 cursor-pointer rounded-full bg-[#088e560a] text-[#088E56] hover:bg-[#088e5615]"
              onClick={nextSlide}
            >
              <HiOutlineArrowRight className="h-5 w-5 transform transition-transform duration-300 ease-out group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SmileSection;
