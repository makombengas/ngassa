'use client';
import SkillsComponent from './skillsComponent/SkillsComponent';
import { useTranslations } from 'next-intl';
import { motion, useAnimation, useInView, useScroll } from 'framer-motion';
import { useRef } from 'react';
const Skills = () => {
  const skillsContent = useTranslations('skillsContent');
  const skillsData = skillsContent.raw('skillsData');
  const scrollRef = useRef();
  const { scrollYProcess } = useScroll({ container: scrollRef });
  const skillsRef = useRef(null);
  const skillsRefInView = useInView(skillsRef);

  return (
    <div
      ref={skillsRef}
      id='skills'
      className='h-full scroll-mt-5 py-4 md:py-22 bg-[#1f2125] xl:bg-[#1A1E29]'>
      <div
        ref={scrollRef}
        className='w-full h-full  flex justify-center items-center'>
        <motion.div
          initial={{ x: -60, opacity: 0 }}
          animate={skillsRefInView ? { x: 0, opacity: 1 } : {}}
          transition={{ delay: 0.25, ease: 'easeInOut' }}
          className='py-8 md:py-0 xl:py-12 px-0 md:px-4 xl:px-12 flex justify-center items-center flex-col    h-full w-full md:max-w-[1450px] xl:max-w-[1250px] ring rounded-md xl:shadow-md md:shadow-[#131313] mx-auto bg-[#1f2125]'>
          <div className='pb-8 flex flex-col justify-center   w-full '>
            <div className='flex flex-col gap-1 md:px-0 px-4 '>
              <motion.h1
                initial={{ y: -60, opacity: 0 }}
                animate={skillsRefInView ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: .5, ease: 'easeInOut' }}
                className='text-md text-sm md:text-sm 2xl:text-lg text-[#E97132] uppercase '>
                {skillsContent('title')}
              </motion.h1>
              <motion.span
                initial={{ y: -60, opacity: 0 }}
                animate={skillsRefInView ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: 1, ease: 'easeInOut' }}
                className='text-white pt-5 text-[1.35rem] md:text-[1.5rem] lg:leading-14 lg:text-[2.5rem] xl:text-[3rem] font-bold '>
                {skillsContent('subtitle')}
              </motion.span>
              <motion.p
                initial={{ y: -60, opacity: 0 }}
                animate={skillsRefInView ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: 1.5, ease: 'easeInOut' }}
                className='text-sm md:text-lg mt-5 text-gray-300 font-thin '>
                {skillsContent('description')}
              </motion.p>
            </div>
          </div>
          <motion.div 
           initial={{ y: -60, opacity: 0 }}
                animate={skillsRefInView ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: 1.5, ease: 'easeInOut' }}
            
          className=' px-4 md:px-0 py-4  w-full grid grid-cols-2  md:grid-cols-4 xl:grid-cols-5 gap-4'>
            {skillsData.map((item) => (
              <motion.div
                initial={{ y: -60, opacity: 0 }}
                animate={skillsRefInView ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: 2, ease: 'easeInOut' }}
                key={item.id}
                className=''>
                <SkillsComponent
                  skills={item}
                  speed={item.speed}
                  delay={item.delay}
                />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Skills;
