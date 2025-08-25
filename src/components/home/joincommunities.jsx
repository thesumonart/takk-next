"use client";

import { ArrowRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { HiOutlineArrowLeft, HiOutlineArrowRight } from "react-icons/hi";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useState } from "react";

const CommunitiesSection = () => {
  const [swiper, setSwiper] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [slidesPerView, setSlidesPerView] = useState(1);

  // Community cards data
  const communityCards = [
    {
      id: 1,
      image: "/town.svg",
      title: "Aberforth Town",
      description:
        "Aberforth Town is a welcoming community that values the well-being and quality of life of its senior residents.",
      alt: "Aberforth Town - Quaint village street with stone buildings",
    },
    {
      id: 2,
      image: "/experience.svg",
      title: "Experience never retires!",
      description:
        "Building stronger communities together! We're all about empowering seniors to stay active and contribute to their communities.",
      alt: "Experience never retires - Elderly person with grandchild",
    },
    {
      id: 3,
      image: "/community.svg",
      title: "The Cycling Community",
      description:
        "We're a community of keen cyclists, dedicated to supporting senior cyclists in maintaining their ability to continue cycling!",
      alt: "The cycling Community - People having conversation outdoors",
    },
    {
      id: 4,
      image: "/town.svg",
      title: "Aberforth Town",
      description:
        "Aberforth Town is a welcoming community that values the well-being and quality of life of its senior residents.",
      alt: "Aberforth Town - Quaint village street with stone buildings",
    },
    {
      id: 5,
      image: "/experience.svg",
      title: "Experience never retires!",
      description:
        "Building stronger communities together! We're all about empowering seniors to stay active and contribute to their communities.",
      alt: "Experience never retires - Elderly person with grandchild",
    },
    {
      id: 6,
      image: "/community.svg",
      title: "The Cycling Community",
      description:
        "We're a community of keen cyclists, dedicated to supporting senior cyclists in maintaining their ability to continue cycling!",
      alt: "The cycling Community - People having conversation outdoors",
    },
  ];

  const handlePrevSlide = () => {
    if (swiper) {
      const currentSlidesPerView = swiper.slidesPerViewDynamic() || 1;
      const currentIndex = swiper.activeIndex;
      const targetIndex = Math.max(0, currentIndex - currentSlidesPerView);
      swiper.slideTo(targetIndex);
    }
  };

  const handleNextSlide = () => {
    if (swiper) {
      const currentSlidesPerView = swiper.slidesPerViewDynamic() || 1;
      const currentIndex = swiper.activeIndex;
      const maxIndex = communityCards.length - currentSlidesPerView;
      const targetIndex = Math.min(
        maxIndex,
        currentIndex + currentSlidesPerView,
      );
      swiper.slideTo(targetIndex);
    }
  };

  return (
    <div>
      <section>
        <div className="container_fluid mx-auto mb-6 px-4 sm:px-6 lg:px-16">
          {/* Header */}
          <div className="mb-8 flex flex-col items-start justify-between gap-6 lg:flex-row">
            <div>
              <h2 className="font-helvetica mb-4 text-3xl leading-snug font-bold sm:text-4xl md:text-5xl">
                <span className="font-bold text-[#F59700]">
                  Join Communities
                </span>{" "}
                <span className="font-normal text-black">That Uplift and</span>
                <br />
                <span className="font-normal text-black">Empower Seniors</span>
              </h2>
              <p className="font-palatino max-w-2xl text-base font-normal text-gray-600 sm:text-lg">
                Join like-minded people and help build a more connected, caring
                world for seniors.
              </p>
            </div>

            {/* Show All Link */}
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

              {/* Arrow animation */}
              <ArrowRightIcon className="relative h-6 w-6 transform text-[#088e56] transition-transform duration-300 ease-out group-hover:translate-x-2 active:translate-x-3" />
            </div>
          </div>

          {/* Community Cards Slider */}
          <div className="mb-12">
            <Swiper
              modules={[Navigation, Pagination]}
              spaceBetween={32}
              slidesPerView={1}
              slidesPerGroup={1}
              loop={false}
              loopFillGroupWithBlank={true}
              breakpoints={{
                640: {
                  slidesPerView: 2,
                  spaceBetween: 32,
                  slidesPerGroup: 2,
                },
                1024: {
                  slidesPerView: 3,
                  spaceBetween: 32,
                  slidesPerGroup: 3,
                },
              }}
              onSwiper={(swiperInstance) => {
                setSwiper(swiperInstance);
                const currentSlidesPerView =
                  swiperInstance.slidesPerViewDynamic() || 1;
                setSlidesPerView(currentSlidesPerView);
                setTotalPages(
                  Math.ceil(communityCards.length / currentSlidesPerView),
                );
              }}
              onSlideChange={(swiperInstance) => {
                const currentSlidesPerView =
                  swiperInstance.slidesPerViewDynamic() || 1;
                const currentPage =
                  Math.floor(
                    swiperInstance.activeIndex / currentSlidesPerView,
                  ) + 1;
                setCurrentSlide(currentPage);
                setSlidesPerView(currentSlidesPerView);
                setTotalPages(
                  Math.ceil(communityCards.length / currentSlidesPerView),
                );
              }}
              onBreakpoint={(swiperInstance) => {
                const currentSlidesPerView =
                  swiperInstance.slidesPerViewDynamic() || 1;
                setSlidesPerView(currentSlidesPerView);
                setTotalPages(
                  Math.ceil(communityCards.length / currentSlidesPerView),
                );
                const currentPage =
                  Math.floor(
                    swiperInstance.activeIndex / currentSlidesPerView,
                  ) + 1;
                setCurrentSlide(currentPage);
              }}
              className="community-swiper"
            >
              {communityCards.map((card) => (
                <SwiperSlide key={card.id}>
                  <div className="group relative cursor-pointer space-y-4">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                      <Image
                        src={card.image}
                        alt={card.alt}
                        className="h-full w-full transform object-cover transition-transform duration-500 group-hover:scale-110"
                        width={400}
                        height={300}
                      />
                    </div>
                    <div className="relative space-y-3">
                      {/* Title */}
                      <h3 className="font-helvetica text-[24px] font-bold text-black transition-colors duration-300 group-hover:text-[#088E56] sm:text-[28px] md:text-[32px]">
                        {card.title}
                      </h3>

                      {/* Description */}
                      <p className="font-palatino text-base font-normal text-gray-600 sm:text-lg md:text-xl">
                        {card.description}
                      </p>

                      {/* Learn More Button */}
                      <div className="translate-y-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                        <Link href="">
                          <span className="font-helvetica inline-flex items-center gap-2 font-medium text-[#088E56]">
                            Learn More{" "}
                            <HiOutlineArrowRight className="h-5 w-5" />
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={handlePrevSlide}
              className="group relative flex h-10 w-10 cursor-pointer items-center justify-center gap-3.5 overflow-hidden rounded-full bg-[#088e560a] p-3.5 text-[#088E56] hover:bg-[#088e5615] sm:h-12 sm:w-12"
            >
              <HiOutlineArrowLeft className="h-5 w-5 transform transition-transform duration-300 ease-out group-hover:-translate-x-1" />
            </Button>

            <span className="text-xs text-gray-500 sm:text-sm">
              {currentSlide} / {totalPages}
            </span>

            <Button
              variant="ghost"
              size="icon"
              onClick={handleNextSlide}
              className="group relative flex h-10 w-10 cursor-pointer items-center justify-center gap-3.5 overflow-hidden rounded-full bg-[#088e560a] p-3.5 text-[#088E56] hover:bg-[#088e5615] sm:h-12 sm:w-12"
            >
              <HiOutlineArrowRight className="h-5 w-5 transform transition-transform duration-300 ease-out group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CommunitiesSection;
