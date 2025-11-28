"use client"
import Image from 'next/image'
import React from 'react'
import Typewriter from './typewriter/Typewriter'
import { useTranslations } from 'use-intl'
import Link from "next/link"
const HomeComponent = () => {
  const typewriter = useTranslations('typewriter')
  const words = typewriter.raw('words')

    
  return (
    <div id='home' className=" w-full h-full -z-10  ">
        <div className="w-full bg-gradient-to-b from-[#E97132] to-[#ff8d4f] h-full">
            <div className="w-full   h-full  flex justify-between  items-center">
                <div className=" lg:w-[50vw]   w-full py-4 lg:py-0 absolute bottom-0 left-1/2 bg-white/60 lg:bg-transparent  -translate-x-1/2 mt-22 lg-mt-0 lg:px-4   lg:h-full   items-center lg:items-start lg:static lg:translate-0  flex flex-col gap-4">
                    <h1 className="  text-3xl text-center lg:text-start lg:text-[4rem] font-bold">Bernard Ngassa</h1>
                    <div className="">
                        <Typewriter words={words} />
                    </div>
                    <Link target="_blank" href={typewriter('url')} download={typewriter('url')} className="cursor-pointer text-sm md:text-base  lg:text-md xl:text-base px-4 py-2  rounded-md bg-[#1A1E29] text-white">
                       {typewriter('btn')}
                    </Link>  
                </div>
                     <Link href="#projects" className="hidden lg:block z-10 absolute bottom-5 animate-bounce translate-x-1/2 left-1/2 text-4xl text-white  2xl:text-[#1A1E29]">V</Link> 
                <div>
                   <div className="w-full  h-full">
                     <Image priority src="/images/home/bg_banner.png" className='  w-full lg:w-[50vw] h-screen  object-cover' width={1500} height={1500} alt="image banner" />
                   </div>
                </div>
       
            </div>
        </div>
    </div>
  )
}

export default HomeComponent