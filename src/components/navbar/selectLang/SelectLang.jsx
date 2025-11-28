'use client';

import { usePathname, useRouter } from '@/i18n/navigation';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation'; // Changé de useParams à useSearchParams
import React, { useState, useTransition } from 'react';
import { useTranslations } from 'use-intl';
import { useLocale } from 'use-intl';

const SelectLang = ({ setOpenLang, openLang }) => {
  const language = useTranslations('Lang');
  const lang = language.raw('lang');
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const pathname = usePathname();
  const searchParams = useSearchParams(); // Utilisez useSearchParams au lieu de useParams
  const currentLocale = useLocale();

  const currentLang =
    lang.find((item) => item.lang === currentLocale) || lang[0];

  const handleLang = (id) => {
    setOpenLang(false);
    const selectedLang = lang.find((item) => item.id === id);

    if (!selectedLang) return;

    startTransition(() => {
      // Créez un objet avec tous les paramètres de recherche actuels
      const params = Object.fromEntries(searchParams.entries());

      router.replace(
        {
          pathname,
          query: params, // Passez les paramètres de recherche ici
        },
        {
          locale: selectedLang.lang,
          scroll:  true,
        }
      );
    });
  };

  return (
    <div className='rounded-md'>
      <div className='text-sm'>
        <div className='flex items-center gap-4 text-black'>
          <div className='w-[20px] h-[20px] relative'>
            <Image
              src={currentLang.img}
              alt={currentLang.text || 'drapeau'}
              sizes='20px'
              fill={true}
            />
          </div>
          <span className='text-sm md:text-md xl:font-semibold'>{currentLang.text}</span>
        </div>
      </div>
      <div
        className={
          openLang
            ? 'rounded-md transition-top ease-in duration-300  absolute left-1/2  md:left-0 -translate-x-1/2 md:-translate-x-0 w-full md:w-auto top-0 border border-gray-300 right-0 bg-white py-2 px-2 cursor-pointer'
            : 'rounded-md transition-all ease-in duration-300 absolute  border border-gray-300 right-0 bg-white py-2 px-4 cursor-pointer top-[-100%] hidden  opacity-0'
        }>
        <div className='flex flex-col w-[6.5rem] justify-between items-center gap-4'>
          {lang.map((item) => (
            <div
              className='w-full relative  flex items-center gap-4'
              key={item.id}
              onClick={() => handleLang(item.id)}>
                  <div className='w-[20px] h-[20px] relative'>
            <Image
               src={item.img}
               alt={item.text || 'drapeau'}
              sizes='20px'
              fill={true}
            />
          </div>
           
              <span className='text-center text-xs  font-medium z-50'>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SelectLang;
