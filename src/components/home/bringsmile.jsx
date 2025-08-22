"use client"

import { ArrowRightIcon } from "lucide-react"
import { HiOutlineArrowRight } from "react-icons/hi";
import { HiOutlineArrowLeft } from "react-icons/hi";


import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link";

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

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % initiativeData.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const goToSlide = (index) => {
    setCurrentSlide(index)
    setIsAutoPlaying(false)
    // Resume auto-play after 5 seconds of inactivity
    setTimeout(() => setIsAutoPlaying(true), 5000)
  }

  const nextSlide = () => {
    goToSlide((currentSlide + 1) % initiativeData.length)
  }

  const prevSlide = () => {
    goToSlide((currentSlide - 1 + initiativeData.length) % initiativeData.length)
  }

  const progressPercentage = ((currentSlide + 1) / initiativeData.length) * 100

  return (
    <div className="container mx-auto">
      <div className="flex flex-col items-start gap-8 relative">
        <header className="flex items-end justify-between relative self-stretch w-full">
          <div className="relative w-[886px] mt-[-1.00px]  font-normal text-transparent text-5xl tracking-[0] leading-[52.8px]">
            <span className="font-bold font-manrope text-[48px] text-[#f59700]">
              Bring a Smile.
              <br />
            </span>
            <span className="text-[#131614] font-manrope font-normal">Choose an Initiative to Support.</span>
          </div>

          <div className="inline-flex items-center gap-2 relative">
            <div className="inline-flex flex-col items-start relative">
            <Link href="/">
                 <div className="relative w-fit mt-[-1.00px] font-helvetica font-medium text-[#088e56] text-lg tracking-[0] leading-[18px] whitespace-nowrap">
                Show All
              </div>
              </Link>
             
              <img className="relative w-3 h-px mb-[-0.50px] object-cover" alt="Vector" src="/vector-1.svg" />
            </div>
            <ArrowRightIcon className="relative w-6 h-6 text-[#088e56]" />
          </div>
        </header>

        <section className="flex flex-col w-full items-start pt-0 pb-9  px-0 relative bg-[#ffedd1] rounded-3xl overflow-hidden">
          <div className="relative w-full h-[500px] overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {initiativeData.map((initiative, index) => (
                <div key={initiative.id} className="w-full flex-shrink-0 relative">
                  <div className="flex items-start relative w-full h-[500px]">
                    {/* Main featured card */}
                    <div className="relative flex-1 grow h-[500px] z-[1] overflow-hidden">
                      <Card className="relative py-0 w-full h-[500px] border-0 rounded-none overflow-hidden">
                        <CardContent className="p-0 relative w-full h-full">
                          <img
                            className="w-full h-full object-cover"
                            alt={initiative.title}
                            src={initiative.image || "/placeholder.svg"}
                          />
                          <div
                            className={`flex flex-col w-full h-[250px] items-start gap-6 px-12 py-8 absolute bottom-0 left-0 backdrop-blur-[80px] !bg-[#088E567A] ${
                              index === currentSlide ? "!bg-[#088E567A] backdrop-blur-[80px] text-white" : "bg-[#088E567A] text-white backdrop-blur-[80px]"
                            } transition-colors duration-500`}
                          >
                            <h2 className="relative self-stretch mt-[-1.00px] [font-family:'Helvetica_Neue-Medium',Helvetica] font-medium text-5xl tracking-[0] leading-[48px]">
                              {initiative.title}
                            </h2>
                            <p className="relative self-stretch [font-family:'Palatino_Linotype-Regular',Helvetica] font-normal text-2xl tracking-[0] leading-[28.8px]">
                              {initiative.description}
                            </p>
                            <div className="inline-flex items-center gap-3 relative">
                              <img
                                className="relative w-8 h-8 object-cover rounded-full"
                                alt={initiative.author}
                                src="/markus.svg"
                              />
                              <span className="relative w-fit [font-family:'Palatino_Linotype-Regular',Helvetica] font-normal text-sm tracking-[0] leading-[14px] whitespace-nowrap">
                                {initiative.author}
                              </span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="relative flex-1  grow z-0 overflow-hidden">
                      <div className="inline-flex items-start relative">
                        {[1, 2].map((offset) => {
                          const previewIndex = (index + offset) % initiativeData.length
                          const previewInitiative = initiativeData[previewIndex]
                          return (
                            <Card
                              key={`${initiative.id}-preview-${offset}`}
                              className="flex flex-col h-[435px] w-[410px] items-start gap-8 pt-0 pb-8 px-0 relative !border-none rounded-none bg-transparent cursor-pointer hover:opacity-80 transition-opacity"
                              onClick={() => goToSlide(previewIndex)}
                            >
                              <CardContent className="p-0 w-full">
                                <img
                                  className=" w-full h-[250px] object-cover"
                                  alt={previewInitiative.title}
                                  src={previewInitiative.image || "/placeholder.svg"}
                                />
                                <div className="flex flex-col items-start gap-4 px-8 py-0 relative self-stretch w-full mt-8">
                                  <div className="flex flex-col items-start gap-2.5 relative self-stretch w-full">
                                    <h3 className="relative ml-[-15px] w-[390px]  mt-[-1.00px] font-helvetica font-medium text-black text-[32px] tracking-[0] leading-[35.2px]">
                                      {previewInitiative.title}
                                    </h3>
                                    <p className="relative ml-[-15px]  font-palatino font-normal text-black text-[14px] tracking-[0] leading-[17.6px]">
                                      {previewInitiative.description}
                                    </p>
                                  </div>
                                  <div className="inline-flex -ml-[15px] items-center gap-2 relative">
                                    <img
                                      className="relative w-6 h-6 object-cover rounded-full"
                                      alt={previewInitiative.author}
                                      src="/markus.svg"
                                    />
                                    <span className="relative w-fit [font-family:'Palatino_Linotype-Regular',Helvetica] font-normal text-[#000000b8] text-sm tracking-[0] leading-[14px] whitespace-nowrap">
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
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex h-px items-center gap-8 px-8 py-0 relative self-stretch w-full">
            <div className="relative flex-1 grow h-1 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#FFBA49] transition-all duration-500 ease-out rounded-full"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>

            <div className="inline-flex items-center gap-1 relative mt-[-23.50px] mb-[-23.50px]">
              <Button
                variant="ghost"
                size="icon"
                className="flex w-12 h-12 items-center justify-center text-[#088E56] gap-3.5 p-3.5 relative bg-[#088e560a] rounded-[999px] overflow-hidden hover:bg-[#088e5615]"
                onClick={prevSlide}
              >
                <HiOutlineArrowLeft className="w-5 h-5" />
              </Button>

              <div className="relative w-12 [font-family:'Manrope',Helvetica] font-normal text-black text-base text-center tracking-[0] leading-4">
                {currentSlide + 1} / {initiativeData.length}
              </div>

              <Button
                variant="ghost"
                size="icon"
                className="flex w-12 h-12 items-center justify-center text-[#088E56] gap-3.5 p-3.5 relative bg-[#088e560a] rounded-[999px] overflow-hidden hover:bg-[#088e5615]"
                onClick={nextSlide}
              >
                <HiOutlineArrowRight className="w-5 h-5" />
              </Button>
            </div>

            <img className="absolute w-[524px] h-1 -top-px left-[30px] bg-[#FFBA49]" alt="Vector" src="/vector-19.svg" />
          </nav>
        </section>
      </div>
    </div>
  )
}

export default BringSmile
