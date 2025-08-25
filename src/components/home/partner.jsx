"use client";
import React from "react";
import { Button } from "../ui/button";
import { LuCircleArrowRight } from "react-icons/lu";
import Image from "next/image";

const Partner = () => {
  const logos = [
    { src: "/ace.svg", alt: "ACE" },
    { src: "/ncf.svg", alt: "NCF" },
    { src: "/careengland.svg", alt: "Care England" },
    { src: "/napa.svg", alt: "NAPA" },
    { src: "/cahsc.svg", alt: "CAHSC" },
  ];

  return (
    <div>
      <div className="container_fluid mb-16 px-4 sm:px-6 lg:px-16">
        {/* Header */}
        <div>
          <h1 className="font-manrope mb-3 text-[48px] font-bold text-[#F59700]">
            Partners{" "}
            <span className="font-normal text-black">and Supporters</span>
          </h1>
          <p className="font-manrope max-w-[800px] text-[24px] font-normal">
            Our work is powered by the generosity and collaboration of amazing
            organizations and individuals who believe in a better life for
            seniors.
          </p>
        </div>

        {/* Button */}
        <div className="mt-6">
          <Button className="group relative inline-flex w-[200px] flex-col items-center gap-2 rounded-full bg-[#088E56] p-6 transition-all duration-300 hover:bg-[#0AA668]">
            <div className="flex items-center gap-2">
              <span>Become a Partner</span>
              <LuCircleArrowRight
                size={24}
                className="transform transition-transform duration-300 ease-out group-hover:translate-x-2 group-active:translate-x-3"
              />
            </div>
            {/* Vector line under the text */}
            <img
              className="-mt-1.5 -ml-30 h-px w-4 object-cover"
              src="/vector-1.svg"
              alt="Vector"
            />
          </Button>
        </div>
      </div>

      {/* Infinite scrolling logos with overlay */}
      <div className="relative mt-12 mb-10 w-full overflow-hidden">
        {/* Gradient overlays */}
        <div className="pointer-events-none absolute top-0 bottom-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent"></div>
        <div className="pointer-events-none absolute top-0 right-0 bottom-0 z-10 w-24 bg-gradient-to-l from-white to-transparent"></div>

        {/* Scrolling content */}
        <div className="animate-infinite-scroll flex">
          {[
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
            ...logos,
          ].map((logo, index) => (
            <div
              key={index}
              className="flex h-[80px] w-[183px] flex-shrink-0 items-center justify-center px-6"
            >
              <Image src={logo.src} alt={logo.alt} width={183} height={80} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Partner;
