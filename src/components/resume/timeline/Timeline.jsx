'use client';

import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { useRef } from 'react';

import { motion, useInView, useScroll } from 'framer-motion';
export default function Timeline({ timeline }) {
    const typewriter = useTranslations('typewriter')

  const scrollRef = useRef();
  const { scrollYProcess } = useScroll({ container: scrollRef });
  const typewriterRef = useRef(null);
  const isTypewriterRefInView = useInView(typewriterRef);
  return (
    <div
      ref={scrollRef}
      className='w-full  max-w-4xl mx-auto mt-8 lg:mt-12 xl:mt-22 md:p-6 '>
      <div ref={typewriterRef} className='relative'>
        {/* Ligne verticale */}
        <motion.div 
        
            initial={{ y: -100, opacity: 0 }}
          animate={isTypewriterRefInView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: .5, ease: 'easeInOut' }}
        className='absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-[#fdc6a8]'></motion.div>

        {/* Événements de la timeline */}
        {timeline.map((item, index) => (
          <motion.div 
          initial={{ y: -60, opacity: 0 }}
          animate={isTypewriterRefInView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 1, ease: 'easeInOut' }}
          key={item.id} className='mb-12 relative'>
            {/* Contenu */}
            <motion.div
              initial={{ y: -60, opacity: 0 }}
          animate={isTypewriterRefInView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 1.5, ease: 'easeInOut' }}
              className={`flex items-center ${
                index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
              }`}>
              {/* Point central */}
              <motion.div 
                  initial={{ x: -60, opacity: 0 }}
          animate={isTypewriterRefInView ? { x: 0, opacity: 1 } : {}}
          transition={{ delay: .5, ease: 'easeInOut' }}
              className='absolute left-1/2 transform -translate-x-1/2 flex items-center justify-center'>
                <motion.div 
                    initial={{ y: -100, opacity: 0 }}
          animate={isTypewriterRefInView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: .5, ease: 'easeInOut' }}
                className='w-5 h-5  md:w-6 md:h-6 rounded-full border-4 bg-[#1A1E29] border-[#E97132] flex items-center justify-center text-white z-10'></motion.div>
              </motion.div>

              {/* Contenu gauche ou droit */}
              <motion.div
                initial={{ x: -60, opacity: 0 }}
          animate={isTypewriterRefInView ? { x: 0, opacity: 1 } : {}}
          transition={{ delay: .5, ease: 'easeInOut' }}
                className={` w-5/10 ${
                  index % 2 === 0 ? '  md:pr-8 text-right' : '  md:pl-8'
                }`}>
                <div className='p-4   bg-white '>
                  <h3 className='text-xs   md:text-xl font-bold '>
                    {item.title}
                  </h3>
                  <span className='text-sm font-semibold text-[#E97132] block mb-2'>
                    {item.period}
                  </span>
                  <p className=' text-sm md:text-base text-gray-700'>
                    {item.details}
                  </p>
                </div>
              </motion.div>

              {/* Espace pour le point central */}
              <motion.div 
                  initial={{ x: -60, opacity: 0 }}
          animate={isTypewriterRefInView ? { x: 0, opacity: 1 } : {}}
          transition={{ delay: .5, ease: 'easeInOut' }}
              className='w-2/12'></motion.div>

              {/* Autre moitié (vide) */}
              <div className='w-5/12'></div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      <motion.div 
        initial={{ y: -60, opacity: 0 }}
          animate={isTypewriterRefInView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 1, ease: 'easeInOut' }}
      
      className=' text-center'>
        
      </motion.div>
    </div>
  );
}
