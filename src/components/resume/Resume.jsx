 'use client'
import { useTranslations } from "next-intl"
import Timeline from "./timeline/Timeline"
import { motion,  useInView, useScroll } from "framer-motion"
import { useRef } from "react"
import Link from "next/link"
const Resume = () => {
    const resume = useTranslations('resume')
    const timeline = resume.raw('timeline')
    const scrollRef = useRef();
      const { scrollYProcess } = useScroll({ container: scrollRef });
      const resumeRef = useRef(null);
      const isResumeRefInView = useInView(resumeRef);
       const typewriter = useTranslations('typewriter')
  return (
    <div ref={scrollRef} id='resume' className="h-full scroll-mt-5  py-8  md:py-12  lg:py-16 xl:py-32">
        <div ref={resumeRef} className="  flex flex-col gap-4 justify-center items-center">
            <motion.h1 
              initial={{ y: -60, opacity: 0 }}
          animate={isResumeRefInView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 0.25, ease: 'easeInOut' }}
            className=' text-4xl uppercase text-[#E97132]  md:text-7xl font-bold'>{resume('title')}</motion.h1>
            <motion.p 
               initial={{ y: -60, opacity: 0 }}
          animate={isResumeRefInView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: .5, ease: 'easeInOut' }}
            className="text-center text-[#1A1E29]/60 px-12 font-thin md:px-0  text-sm md:text-lg xl:text-3xl">
                {resume('subtitle')}
            </motion.p>
        </div>
          <div 
         
          className="flex flex-col gap-4 justify-center items-center">

        <Timeline timeline={timeline} />
        <Link
                  target="_blank" href={typewriter('url')} download={typewriter('url')}
                  className='px-6 py-2 cursor-pointer bg-[#1A1E29] text-white rounded-md hover:bg-[#1A1E29]/80 transition'>
                  {typewriter('btn')}
                </Link>
          </div>
       </div>
  
  )
}

export default Resume