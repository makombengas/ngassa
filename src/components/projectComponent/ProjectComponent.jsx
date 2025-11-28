"use client"
import Carousel from "./carousel/Carousel";
import { motion,  useInView, useScroll } from "framer-motion"
import { useRef } from "react";
import { useTranslations } from "next-intl";
const ProjectComponent = () => {
   const scrollRef = useRef();
      const { scrollYProcess } = useScroll({ container: scrollRef });
      const projectsRef = useRef(null);
      const isProjectsRefInView = useInView(projectsRef);
      const projects = useTranslations('projects')
      const carouselData = projects.raw('carouselData')
  return (
    <div ref={scrollRef} id='projects' className='  bg-[#1A1E29]/90 text-white  w-full h-full scroll-mt-8 md:scroll-mt-5  py-8  md:py-12  lg:py-16 xl:py-22'>
      <div ref={projectsRef} className='w-full  h-full'>
        <div className='flex flex-col gap-4 justify-center items-center'>
          <motion.h1 
           initial={{ y: -60, opacity: 0 }}
          animate={isProjectsRefInView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: .25, ease: 'easeInOut' }}
          className=' text-4xl text-center uppercase text-[#E97132]  md:text-7xl font-bold'>
          {projects('title')}
          </motion.h1>
          <motion.p 
           initial={{ y: -60, opacity: 0 }}
          animate={isProjectsRefInView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: .5, ease: 'easeInOut' }}
          className='text-gray-300  text-center w-full max-w-5xl px-4 mx-auto md:px-32 lg:px-12 font-thin   text-sm md:text-lg xl:text-3xl'>
           {projects('subtitle')}
          </motion.p>
        <motion.div 
         initial={{ y: -60, opacity: 0 }}
          animate={isProjectsRefInView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 1, ease: 'easeInOut' }}
        className="">
            <Carousel carouselData={carouselData} />
        </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProjectComponent;
