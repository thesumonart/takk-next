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

           <div className="2xl:mx-0 mx-auto 2xl:mt-0 mt-[35px]">
            <div className="bg-[#088E56]/[0.08] 2xl:rounded-none rounded-xl p-9 w-[500px] h-[427px]  2xl:ml-[-18px] -z-10">
           <p className='font-palatino font-normal mb-4 text-[30px]'>After a life-changing injury, Elizabeth found hope and healing through the generosity of 50 donors and a caring support network. Help more seniors write their own comeback stories...</p>
           <Link href="">
           <h1 className='flex items-center gap-[10px] font-helvetica font-medium text-[18px] text-[#088E56]'>Read More <LuCircleArrowRight/></h1>
           </Link>
           </div>
           </div>
           <div className="2xl:-mt-[138px] mt-[35px] 2xl:-ml-[31px]">
            <Image src="/eli2.svg" width={490} height={500} alt='Eli2' className='h-[630px] 2xl:mx-0 mx-auto'/>
           </div>

        </div>
      
    </div>
  )
}

export default storyoftheday
