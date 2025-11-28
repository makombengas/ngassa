import { Link } from '@/i18n/navigation'
import Image from 'next/image'
import React from 'react'

const CardCarousel = ({data}) => {
    
  return (
    <div className="max-w-3xl mx-auto w-full">
        <div className="group grid bg-white h-full   grid-cols-1 md:grid-cols-2  w-full ">
            <div className=" w-fit h-fit bg-[#ffffff]"> 
                <Image src={data.image} className=' md:scale-85  md:group-hover:scale-100 transition ease-in-out delay-75 duration-300  w-full h-fit  md:h-full  object-cover' width={1500} height={1500} alt="image banner" />
            </div>
            <div className="w-fit flex flex-col justify-center p-4 gap-4 h-full">
                <span className=" text-xl   font-medium text-[#E97132]">
                    {data.title}
                </span>
                <h1 className=" text-[#1A1E29] text-2xl md:text-4xl font-bold">
                   {data.subtitle}
                </h1>
                <p className="text-gray-600 pr-4 ">
                    {data.description}
                </p>
               <div className=" mt-5 flex justify-end items-center gap-2">
                 <Link  href={data.slug} className="transition ease-in-out delay-75 duration-300 group-hover:border-none group-hover:bg-[#E97132] flex justify-center items-center w-12 h-12 md:w-16 md:h-16 mr-5  rounded-full border-[1px] border-[#1A1E29]">
                    <Image src="/images/carousel/arrow.svg" className='w-full h-full  object-cover' width={100} height={100} alt="image banner" />
                 </Link>
               </div>
            </div>
        </div>
    </div>
  )
}

export default CardCarousel