'use client';

import { about_contact, about_content, aboutMe_skillsData } from '@/data/data';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import Link from 'next/link';
import { motion,  useInView, useScroll } from "framer-motion"
import { useRef } from 'react';
const AboutComponent = () => {
  const about_content = useTranslations('about_content');
  const about_contactArray = useTranslations('About_contact');
  const about_contact = about_contactArray.raw('about_contact');
  const aboutSkills = useTranslations('aboutSkills');
  const aboutMe_skillsData = aboutSkills.raw('AboutMe_skillsData');
  const scrollRef = useRef();
  const { scrollYProcess } = useScroll({ container: scrollRef });
  const aboutRef = useRef(null);
  const isAboutRefInView = useInView(aboutRef);

  return (
    <div
      id='about-me'
      ref={aboutRef}
      className='scroll-mt-5 md:scroll-mt-0  bg-[#1A1E29] py-4 md:py-16 lg:py-4 2xl:py-0  w-full h-full'>
      <div ref={scrollRef} className='   ring-[1px]   place-content-center place-items-center grid grid-cols-1 md:grid-cols-2'>
        {/* About me */}
        <div className='flex justify-center items-center flex-col w-full h-full text-white'>
          <div className='flex flex-col  2xl:gap-2.5  2xl:max-w-[40rem] mx-auto w-full h-fit  py-4 px-4'>
            <motion.h1 
            initial={{ x: -60, opacity: 0 }}
          animate={isAboutRefInView ? { x: 0, opacity: 1 } : {}}
          transition={{ delay: 0.25, ease: 'easeInOut' }}
            className='text-md text-sm md:text-sm 2xl:text-lg text-[#E97132] uppercase '>
              {about_content('title')}{' '}
            </motion.h1>
            <motion.span 
             initial={{ y: -60, opacity: 0 }}
          animate={isAboutRefInView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: .5, ease: 'easeInOut' }}
            className='pt-5 text-[1.35rem] md:text-[1.5rem] lg:leading-14 lg:text-[2.5rem] xl:text-[3rem] font-bold '>
              {about_content('subtitle')}
            </motion.span>
            <motion.p 
             initial={{ y: -60, opacity: 0 }}
          animate={isAboutRefInView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 1, ease: 'easeInOut' }}
            className='text-sm md:text-lg text-gray-300 font-thin mt-2'>
              {about_content('description')}
            </motion.p>
            <div className='w-full h-full gap-y-4 grid grid-cols-2 gap-2 mt-4'>
              {aboutMe_skillsData.map((item) => (
                <motion.div
                 initial={{ y: -60, opacity: 0 }}
          animate={isAboutRefInView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 1.5, ease: 'easeInOut' }}
                  key={item.id}
                  className='w-full h-full flex  items-center gap-3'>
                  <Image
                    src='/images/about/check.svg'
                    className=' w-5 h-5 md:w-8 md:h-8  object-contain'
                    width={100}
                    height={100}
                    alt='image_icon'
                  />
                  <span className='text-[.68rem] md:text-[.8rem] lg:text-xl md:pr-1.5 font-medium '>
                    {item.title}
                  </span>
                </motion.div>
              ))}
            </div>

            <motion.div 
             initial={{ y: -60, opacity: 0 }}
          animate={isAboutRefInView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 2, ease: 'easeInOut' }}
            className='w-full  bg-[#fff]/15 shadow-md ring-2 ring-[#1A1E29]/30 py-4 px-4 rounded-md h-full flex justify-center wrap items-center flex-col md:flex-row gap-4 md:gap-0  lg:gap-4 xl:gap-2 mt-4 '>
              {about_contact.map((item) => (
                <motion.div
                  initial={{ y: -60, opacity: 0 }}
          animate={isAboutRefInView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 2.5, ease: 'easeInOut' }}
                  key={item.id}
                  className='flex justify-center items-center gap-2 lg:gap-4 w-full h-full'>
                  <div className='p-2 w-12 h-10 lg:w-16.5 lg:h-12.5 2xl:w-20 2xl:h-16 rounded-full bg-[#1A1E29] flex justify-center items-center'>
                    <Image
                      src={item.image}
                      className=' w-5 h-5 lg:w-6.5 lg:h-6.5 xl:w-8 xl:h-8  object-cover'
                      width={100}
                      height={100}
                      alt={item.title}
                    />
                  </div>
                  <div className='w-full h-full justify-center flex flex-col gap-1'>
                    <span className='text-[.68rem] lg:text-[.85rem] uppercase  text-[#E97132]'>
                      {item.title}
                    </span>
                    <Link
                      href={item.url}
                      className=' text-[.8rem] lg:text-[1rem] 2xl:text-xl md:pr-1.5  text-white/80'>
                      {item.subtitle}
                    </Link>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* About me image container */}
        <div className='pt-8 xl:pt-0 w-full h-full'>
          <motion.div 
           initial={{ y: 60, opacity: 0 }}
          animate={isAboutRefInView ? { y: 0, opacity: 3 } : {}}
          transition={{ delay: 1, ease: 'easeInOut' }}
          
          className='relative w-full flex md:justify-center  md:items-center h-full xl:h-[60rem]'>
            <Image
              src='/images/about/about_me.jpg'
              className='z-1   w-full h-fit  xl:h-[35rem] object-contain'
              width={1500}
              height={1500}
              alt='image'
            />
            <Image
              src='/images/about/about_me.jpg'
              className='rotate-y-180 hidden xl:block  absolute bottom-22   opacity-12  w-full h-fit md:h-[35rem] object-contain'
              width={1500}
              height={1500}
              alt='image'
            />
            <div className='w-full h-full z-2   absolute top-1/2 gap-2 left-1/2   -translate-x-1/2 -translate-y-1/2 py-1 px-2 bg-gradient-to-t md:bg-gradient-to-r from-[#1A1E29] to-[#1A1E29]/0 flex justify-center items-center'></div>
            <motion.div
             initial={{ x: -60, opacity: 0 }}
          animate={isAboutRefInView ? { x: 0, opacity: 1 } : {}}
          transition={{ delay: 2.5, ease: 'easeInOut' }}
            className='absolute z-3 top-[55%] md:top-[55%] lg:top-[56%] xl:top-[55%] gap-2 left-1/2 md:left-[30%] -translate-x-1/2 -translate-y-1/2 py-1 px-2  bg-white rounded-3xl  flex justify-center items-center'>
              <Image
                src={about_content('iconOne')}
                className='w-6 h-6   xl:w-12 xl:h-12 object-contain'
                width={100}
                height={100}
                alt={about_content('iconOne_text')}
              />
              <span className=' text-[.68rem] md:text-md xl:text-xl md:pr-1.5 font-bold text-[#1A1E29]'>
                {about_content('iconOne_text')}
              </span>
            </motion.div>

            <motion.div 
             initial={{ x: -80, opacity: 0 }}
          animate={isAboutRefInView ? { x: 0, opacity: 1 } : {}}
          transition={{ delay: 3, ease: 'easeInOut' }}
            className='absolute z-3 top-[65%] md:top-[65%] gap-2 left-1/2 md:left-[40%] -translate-x-1/2 -translate-y-1/2 py-1 px-2 rounded-3xl bg-white   flex justify-center items-center'>
              <Image
                src={about_content('iconTwo')}
                className='rounded-full   w-6 h-6   xl:w-12 xl:h-12 object-contain'
                width={100}
                height={100}
                alt={about_content('iconTwo_text')}
              />
              <span className=' text-[.68rem] md:text-md xl:text-xl md:pr-1.5 font-bold text-[#1A1E29]'>
                {about_content('iconTwo_text')}
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AboutComponent;
