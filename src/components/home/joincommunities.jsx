import { ArrowRightIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { HiOutlineArrowLeft, HiOutlineArrowRight } from "react-icons/hi"

export default function CommunitiesSection() {
  return (
    <div>
      <section>
        <div className="container mx-auto px-4 sm:px-6 lg:px-16 mb-6">
          {/* Header */}
          <div className="flex flex-col lg:flex-row justify-between items-start gap-6 mb-8">
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-helvetica font-bold mb-4 leading-snug">
                <span className="text-[#F59700] font-bold">Join Communities</span>{" "}
                <span className="text-black font-normal">That Uplift and</span>
                <br />
                <span className="text-black font-normal">Empower Seniors</span>
              </h2>
              <p className="text-gray-600 font-palatino font-normal text-base sm:text-lg max-w-2xl">
                Join like-minded people and help build a more connected, caring world for seniors.
              </p>
            </div>

            {/* Show All Link */}
             <div className="inline-flex items-center gap-2 relative group cursor-pointer">
  <div className="inline-flex flex-col items-start relative">
    <Link href="/">
      <div className="relative w-fit font-helvetica font-medium text-[#088e56] text-lg leading-[18px] whitespace-nowrap transition-colors duration-300 group-hover:text-[#065c3d]">
        Show All
      </div>
    </Link>
    <img className="relative w-3 h-px object-cover" alt="Vector" src="/vector-1.svg" />
  </div>

  {/* Arrow animation */}
  <ArrowRightIcon
    className="relative w-6 h-6 text-[#088e56] transform transition-transform duration-300 ease-out group-hover:translate-x-2 active:translate-x-3"
  />
</div>
          </div>

          {/* Community Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {/* Aberforth Town Card */}
            <div className="group relative space-y-4 cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl aspect-[4/3]">
                <Image
                  src="/town.svg"
                  alt="Aberforth Town - Quaint village street with stone buildings"
                  className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                  width={400}
                  height={300}
                />
              </div>
              <div className="relative space-y-3">
                {/* Title */}
                <h3 className="text-[24px] sm:text-[28px] md:text-[32px] font-bold font-helvetica text-black transition-colors duration-300 group-hover:text-[#088E56]">
                  Aberforth Town
                </h3>

                {/* Description */}
                <p className="text-gray-600 font-palatino font-normal text-base sm:text-[18px] md:text-[20px] leading-relaxed">
                  Aberforth Town is a welcoming community that values the well-being and quality of life of its senior residents.
                </p>

                {/* Learn More Button */}
                <div className="opacity-0 translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                  <Link href="">
                    <span className="inline-flex items-center gap-2 text-[#088E56] font-helvetica font-medium">
                      Learn More <HiOutlineArrowRight className="w-5 h-5" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Experience never retires Card */}
            <div className="group relative space-y-4 cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl aspect-[4/3]">
                <Image
                  src="/experience.svg"
                  width={400}
                  height={300}
                  alt="Experience never retires - Elderly person with grandchild"
                  className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="relative space-y-3">
                {/* Title */}
                <h3 className="text-[24px] sm:text-[28px] md:text-[32px] font-bold font-helvetica text-black transition-colors duration-300 group-hover:text-[#088E56]">
                  Experience never retires!
                </h3>

                {/* Description */}
                <p className="text-gray-600 font-palatino font-normal text-base sm:text-[18px] md:text-[20px] leading-relaxed">
                  Building stronger communities together! We're all about empowering seniors to stay active and contribute to their communities.
                </p>

                {/* Learn More Button */}
                <div className="opacity-0 translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                  <Link href="">
                    <span className="inline-flex items-center gap-2 text-[#088E56] font-helvetica font-medium">
                      Learn More <HiOutlineArrowRight className="w-5 h-5" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>

            {/* The cycling Community Card */}
            <div className="group relative space-y-4 cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl aspect-[4/3]">
                <Image
                  src="/community.svg"
                  width={400}
                  height={300}
                  alt="The cycling Community - People having conversation outdoors"
                  className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="relative space-y-3">
                {/* Title */}
                <h3 className="text-[24px] sm:text-[28px] md:text-[32px] font-bold font-helvetica text-black transition-colors duration-300 group-hover:text-[#088E56]">
                  The Cycling Community
                </h3>

                {/* Description */}
                <p className="text-gray-600 font-palatino font-normal text-base sm:text-[18px] leading-relaxed">
                  We're a community of keen cyclists, dedicated to supporting senior cyclists in maintaining their ability to continue cycling!
                </p>

                {/* Learn More Button */}
                <div className="opacity-0 translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                  <Link href="">
                    <span className="inline-flex items-center gap-2 text-[#088E56] font-helvetica font-medium">
                      Learn More <HiOutlineArrowRight className="w-5 h-5" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-4">
  <Button
    variant="ghost"
    size="icon"
    className="group flex w-10 h-10 sm:w-12 sm:h-12 items-center justify-center text-[#088E56] gap-3.5 p-3.5 relative bg-[#088e560a] rounded-full overflow-hidden hover:bg-[#088e5615]"
  >
    <HiOutlineArrowLeft className="w-5 h-5 transform transition-transform duration-300 ease-out group-hover:-translate-x-1" />
  </Button>

  <span className="text-gray-500 text-xs sm:text-sm">1 / 3</span>

  <Button
    variant="ghost"
    size="icon"
    className="group flex w-10 h-10 sm:w-12 sm:h-12 items-center justify-center text-[#088E56] gap-3.5 p-3.5 relative bg-[#088e560a] rounded-full overflow-hidden hover:bg-[#088e5615]"
  >
    <HiOutlineArrowRight className="w-5 h-5 transform transition-transform duration-300 ease-out group-hover:translate-x-1" />
  </Button>
</div>

        </div>
      </section>
    </div>
  )
}
