import React from "react";
import { Button } from "../ui/button";
import { LuCircleArrowRight } from "react-icons/lu";
import Image from "next/image";

const Partner = () => {
  const logos = [
    { src: "/ace.svg", alt: "ACE" },
    { src: "/ncf.svg", alt: "NCF" },
    { src: "/care-england.svg", alt: "Care England" },
    { src: "/napa.svg", alt: "NAPA" },
    { src: "/cahsc.svg", alt: "CAHSC" },
  ];

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-16 mb-16">
      {/* Header */}
      <div>
        <h1 className="font-manrope font-bold mb-3 text-[#F59700] text-[48px]">
          Partners <span className="font-normal text-black">and Supporters</span>
        </h1>
        <p className="font-manrope font-normal text-[24px] max-w-[800px]">
          Our work is powered by the generosity and collaboration of amazing organizations and
          individuals who believe in a better life for seniors.
        </p>
      </div>

      {/* Button */}
      <div className="mt-6">
        <Button className="flex gap-2 rounded-full bg-[#088E56] p-6 hover:bg-[#0AA668] transition">
          <span>Become a Partner</span>
          <LuCircleArrowRight size={24} />
        </Button>
      </div>

      {/* Infinite scrolling logos */}
      <div className="mx-auto mt-12 infinite-scroll-container">
  <div className="infinite-scroll-wrapper">
    {/* Original logos */}
    {logos.map((logo, index) => (
      <div key={index} className="inline-block">
        <Image src={logo.src} alt={logo.alt} width={100} height={50} />
      </div>
    ))}
    {/* Duplicate logos for seamless scroll */}
    {logos.map((logo, index) => (
      <div key={index + logos.length} className="inline-block">
        <Image src={logo.src} alt={logo.alt} width={100} height={50} />
      </div>
    ))}
  </div>
</div>

    </div>
  );
};

export default Partner;
