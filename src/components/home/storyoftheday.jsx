import Image from "next/image";
import Link from "next/link";
import React from "react";
import { LuCircleArrowRight } from "react-icons/lu";

const storyoftheday = () => {
  return (
    <div className="container_fluid mx-auto mb-6 px-4 sm:px-6 lg:px-16">
      <div className="flex items-center gap-[5px]">
        <Image src="/done.svg" width={24} height={24} alt="done" />
        <h1 className="font-palatino text-[16px] font-bold text-[#088E56]">
          Story of the day
        </h1>
      </div>
      <div className="">
        <h1 className="font-helvetica mb-6 w-full text-2xl leading-tight font-normal sm:text-3xl md:text-4xl lg:text-5xl xl:w-[1100px]">
          Elizabeth is Walking Again After Her Injury Because{" "}
          <span className="font-bold text-[#F59700]">
            People Like You Cared
          </span>{" "}
          an Initiative to Support.
        </h1>
      </div>

      <div className="mt-[60px] flex flex-col 2xl:flex-row">
        <div className="">
          <Image
            src="/eli1.svg"
            width={770}
            height={500}
            className="mx-auto 2xl:mx-0"
            alt="Eli"
          />
        </div>

        <div className="mx-auto mt-[20px] px-4 sm:px-6 2xl:mx-0 2xl:mt-0">
          <div className="-z-10 h-auto min-h-[280px] w-full max-w-[500px] rounded-xl bg-[#088E56]/[0.08] p-5 sm:p-6 md:p-8 lg:p-9 2xl:ml-[-45px] 2xl:h-[417px] 2xl:w-[500px] 2xl:rounded-none">
            <p className="font-palatino mb-4 text-base leading-relaxed font-normal sm:text-lg md:text-xl lg:text-2xl xl:text-[26px] 2xl:text-[28px]">
              After a life-changing injury, Elizabeth found hope and healing
              through the generosity of 50 donors and a caring support network.
              Help more seniors write their own comeback stories...
            </p>
            <Link href="">
              <div className="group relative inline-flex cursor-pointer flex-col items-start">
                <h1 className="font-helvetica flex items-center gap-2 text-sm font-medium text-[#088E56] transition-colors duration-300 group-hover:text-[#065c3d] sm:gap-3 sm:text-base md:text-lg lg:text-xl">
                  Read More
                  <LuCircleArrowRight className="transform text-base transition-transform duration-300 ease-out group-hover:translate-x-2 group-active:translate-x-3 sm:text-lg md:text-xl" />
                </h1>
                <img
                  className="-mt-0.5 h-px w-3 object-cover"
                  alt="Vector"
                  src="/vector-1.svg"
                />
              </div>
            </Link>
          </div>
        </div>

        <div className="mt-[35px] 2xl:-mt-[145px] 2xl:-ml-[35px]">
          <Image
            src="/eli2.svg"
            width={490}
            height={500}
            alt="Eli2"
            className="mx-auto h-[630px] 2xl:mx-0"
          />
        </div>
      </div>
    </div>
  );
};

export default storyoftheday;
