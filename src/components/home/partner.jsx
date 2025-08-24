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
      <div className="container mx-auto px-4 sm:px-6 lg:px-16 mb-16">
        {/* Header */}
        <div>
          <h1 className="font-manrope font-bold mb-3 text-[#F59700] text-[48px]">
            Partners{" "}
            <span className="font-normal text-black">and Supporters</span>
          </h1>
          <p className="font-manrope font-normal text-[24px] max-w-[800px]">
            Our work is powered by the generosity and collaboration of amazing
            organizations and individuals who believe in a better life for
            seniors.
          </p>
        </div>

        {/* Button */}
       <div className="mt-6">
  <Button className="relative w-[200px] gap-2 rounded-full bg-[#088E56] p-6 hover:bg-[#0AA668] transition-all duration-300 inline-flex flex-col items-center group">
    <div className="flex items-center gap-2">
      <span>Become a Partner</span>
      <LuCircleArrowRight 
        size={24} 
        className="transform transition-transform duration-300 ease-out group-hover:translate-x-2 group-active:translate-x-3" 
      />
    </div>
    {/* Vector line under the text */}
    <img className="w-4 h-px -mt-1.5 -ml-30 object-cover" src="/vector-1.svg" alt="Vector" />
  </Button>
</div>


      </div>

      {/* Infinite scrolling logos with overlay */}
      <div className="relative w-full overflow-hidden mb-10 mt-12">
        {/* Gradient overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent pointer-events-none z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent pointer-events-none z-10"></div>

        {/* Scrolling content */}
        <div className="flex animate-infinite-scroll">
          {[...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos,, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos].map((logo, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-[183px] h-[80px] flex items-center justify-center px-6"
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
