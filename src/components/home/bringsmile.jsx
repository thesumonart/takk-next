"use client"

import { ArrowRightIcon } from "lucide-react"
import { HiOutlineArrowRight, HiOutlineArrowLeft } from "react-icons/hi"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

const initiativeData = [
  {
    id: 1,
    title: "Cycling the world from home",
    description: "Support our enthusiastic senior cyclists and their ability to cycle around the world",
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
    description: "Our well-being team has decided to get a kitchen garden in place at our care home.",
    author: "Markus Wood",
    image: "/kitchen.svg",
    featured: false,
  },
]

const BringSmile = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [visibleCount, setVisibleCount] = useState(3)

  // Create a much longer array for a seamless loop
  const duplicatedInitiatives = Array(10).fill(initiativeData).flat();

  // Handle responsive visible images
  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth < 768) {
        setVisibleCount(1)
      } else if (window.innerWidth < 1280) {
        setVisibleCount(1)
      } else {
        setVisibleCount(3)
      }
    }

    updateVisibleCount()
    window.addEventListener("resize", updateVisibleCount)
    return () => window.removeEventListener("resize", updateVisibleCount)
  }, [])

  // Auto-playing logic
  useEffect(() => {
    if (!isAutoPlaying) return
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1))
    }, 5000)
    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const goToSlide = (index) => {
    setCurrentSlide(index)
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 5000)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => prev + 1)
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 5000)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => prev - 1)
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 5000)
  }

  // Calculate the index for the progress bar, resetting for the loop
  const progressIndex = currentSlide % initiativeData.length
  const progressPercentage = ((progressIndex + 1) / initiativeData.length) * 100

  return (
    <div className="container mx-auto mb-[100px] px-4 sm:px-6 lg:px-16">
      <div className="relative flex flex-col items-start gap-8">
        <header className="relative flex w-full items-end justify-between self-stretch">
          <div className="relative w-[886px] text-5xl leading-[52.8px] font-normal tracking-[0] text-transparent">
            <span className="font-manrope text-[48px] font-bold text-[#f59700]">
              Bring a Smile.
              <br />
            </span>
            <span className="font-manrope font-normal text-[#131614]">Choose an Initiative to Support.</span>
          </div>

          <div className="group relative inline-flex cursor-pointer items-center gap-2">
            <div className="relative inline-flex flex-col items-start">
              <Link href="/">
                <div className="font-helvetica relative w-fit text-lg leading-[18px] font-medium whitespace-nowrap text-[#088e56] transition-colors duration-300 group-hover:text-[#065c3d]">
                  Show All
                </div>
              </Link>
              <img className="relative h-px w-3 object-cover" alt="Vector" src="/vector-1.svg" />
            </div>
            <ArrowRightIcon className="relative h-6 w-6 transform text-[#088e56] transition-transform duration-300 ease-out group-hover:translate-x-2 active:translate-x-3" />
          </div>
        </header>

        <section className="relative flex w-full flex-col items-start overflow-hidden rounded-3xl bg-[#ffedd1] pb-12">
          <div className="relative h-[500px] w-full overflow-hidden">
            <div className="relative flex h-[500px] w-full items-start">
              {/* Main featured card */}
              <div className="relative z-[1] h-[480px] flex-1 grow overflow-hidden xl:h-[550px]">
                <Card className="relative h-[500px] w-full overflow-hidden rounded-none border-0 py-0">
                  <CardContent className="relative h-full w-full p-0">
                    {/* Photo container with sliding animation */}
                    <div className="relative h-full w-full overflow-hidden">
                      <div
                        className="flex h-full transition-transform duration-700 ease-in-out"
                        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                      >
                        {duplicatedInitiatives.map((initiative, index) => (
                          <div key={index} className="relative h-full w-full flex-shrink-0">
                            <img
                              className="h-full w-full object-cover"
                              alt={initiative.title}
                              src={initiative.image || "/placeholder.svg"}
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Content overlay with sliding animation */}
                    <div className="absolute bottom-0 left-0 w-full overflow-hidden">
                      <div
                        className="flex transition-transform duration-700 ease-in-out"
                        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                      >
                        {duplicatedInitiatives.map((initiative, index) => (
                          <div
                            key={`content-${index}`}
                            className="flex h-[250px] w-full flex-shrink-0 flex-col items-start gap-2 2xl:gap-4 !bg-[#088E567A] px-6 py-7 text-white backdrop-blur-[80px] transition-colors duration-500 sm:px-8 md:px-10 lg:px-12"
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
                              <span className="font-palatino text-xs sm:text-sm md:text-base">{initiative.author}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {visibleCount > 1 && (
                <div className="relative z-0 flex-1 grow overflow-hidden">
                  <div
                    className="relative inline-flex items-start transition-transform duration-700 ease-in-out"
                    style={{ transform: `translateX(${currentSlide * 0}px)` }}
                  >
                    {Array.from({ length: visibleCount - 1 }).map((_, offset) => {
                      const previewIndex = (currentSlide + offset + 1) % initiativeData.length
                      const previewInitiative = initiativeData[previewIndex]
                      return (
                        <Card
                          key={`preview-${previewIndex}-${offset}`}
                          className="flex h-[500px] w-[442px] cursor-pointer flex-col items-start gap-8 border-none bg-transparent py-0 pb-8 shadow-none transition-all duration-500 hover:opacity-80 xl:w-[410px]"
                          onClick={() => goToSlide(previewIndex)}
                        >
                          <CardContent className="w-full p-0">
                            <div className="overflow-hidden">
                              <img
                                className="h-[250px] w-full object-cover transition-transform duration-500 "
                                alt={previewInitiative.title}
                                src={previewInitiative.image || "/placeholder.svg"}
                              />
                            </div>
                            <div className="mt-8 flex flex-col items-start gap-4 px-8">
                              <h3 className="font-helvetica text-[32px] transition-colors duration-300">
                                {previewInitiative.title}
                              </h3>
                              <p className="font-palatino text-[14px]">{previewInitiative.description}</p>
                              <div className="inline-flex items-center gap-2">
                                <img
                                  className="h-6 w-6 rounded-full"
                                  alt={previewInitiative.author}
                                  src="/markus.svg"
                                />
                                <span className="text-sm font-palatino text-[#000000b8]">
                                  {previewInitiative.author}
                                </span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Navigation */}
          <nav className="relative flex h-px w-full items-center gap-8 px-8">
            <div className="relative mt-[4px] h-1 flex-1 grow overflow-hidden rounded-full bg-gray-200">
              <div
                className="h-full rounded-full bg-[#FFBA49] transition-all duration-500 ease-out"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>

           <div className="relative mt-[5px] inline-flex items-center gap-1">
  <Button
    variant="ghost"
    size="icon"
    className="h-12 w-12 rounded-full bg-[#088e560a] text-[#088E56] hover:bg-[#088e5615] group"
    onClick={prevSlide}
  >
    <HiOutlineArrowLeft className="h-5 w-5 transform transition-transform duration-300 ease-out group-hover:-translate-x-1" />
  </Button>

  <div className="w-12 text-center text-base">
    {progressIndex + 1} / {initiativeData.length}
  </div>

  <Button
    variant="ghost"
    size="icon"
    className="h-12 w-12 rounded-full bg-[#088e560a] text-[#088E56] hover:bg-[#088e5615] group"
    onClick={nextSlide}
  >
    <HiOutlineArrowRight className="h-5 w-5 transform transition-transform duration-300 ease-out group-hover:translate-x-1" />
  </Button>
</div>
 </nav>
        </section>
      </div>
    </div>
  )
}

export default BringSmile