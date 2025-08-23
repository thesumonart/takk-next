import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { LuCircleArrowRight } from 'react-icons/lu'

const storyoftheday = () => {
  return (
    <div className='container mx-auto px-4 sm:px-6 lg:px-16 mb-6'>
        <div className="flex items-center gap-[5px]">
            <Image src="/done.svg" width={24} height={24} alt='done'/>
            <h1 className='font-palatino text-[#088E56] font-bold text-[16px]'>Story of the day</h1>
        </div>
        <div className="">
            <h1 className='font-helvetica font-normal mb-6 
                 text-2xl sm:text-3xl md:text-4xl lg:text-5xl 
                 xl:w-[1100px] w-full leading-tight '>Elizabeth is Walking Again After Her Injury Because <span className='text-[#F59700] font-bold'>People Like You Cared</span> an Initiative to Support.</h1>

        </div>

        <div className="2xl:flex-row flex flex-col  mt-[60px]">
           <div className="">
             <Image src="/eli1.svg" width={770} height={500} className='2xl:mx-0 mx-auto' alt='Eli'/>
           </div>

          <div className="2xl:mx-0 mx-auto 2xl:mt-0 mt-[20px] px-4 sm:px-6">
  <div className="bg-[#088E56]/[0.08] 2xl:rounded-none rounded-xl p-5 sm:p-6 md:p-8 lg:p-9 w-full max-w-[500px] 2xl:w-[500px] h-auto min-h-[280px] 2xl:h-[417px] 2xl:ml-[-45px] -z-10">
    <p className="font-palatino font-normal mb-4 text-base sm:text-lg md:text-xl lg:text-2xl xl:text-[26px] 2xl:text-[28px] leading-relaxed">
      After a life-changing injury, Elizabeth found hope and healing through the generosity of 50 donors and a caring support network. 
      Help more seniors write their own comeback stories...
    </p>
   <Link href="">
  <div className="inline-flex flex-col items-start relative group cursor-pointer">
    <h1 className="flex items-center gap-2 sm:gap-3 font-helvetica font-medium text-sm sm:text-base md:text-lg lg:text-xl text-[#088E56] transition-colors duration-300 group-hover:text-[#065c3d]">
      Read More
      <LuCircleArrowRight className="text-base sm:text-lg md:text-xl transform transition-transform duration-300 ease-out group-hover:translate-x-2 group-active:translate-x-3" />
    </h1>
    <img
      className="w-3 h-px -mt-0.5 object-cover"
      alt="Vector"
      src="/vector-1.svg"
    />
  </div>
</Link>


  </div>
</div>

           <div className="2xl:-mt-[145px] mt-[35px] 2xl:-ml-[35px]">
            <Image src="/eli2.svg" width={490} height={500} alt='Eli2' className='h-[630px] 2xl:mx-0 mx-auto'/>
           </div>

        </div>
      
    </div>
  )
}

export default storyoftheday
