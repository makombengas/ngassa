 'use client'

import { useTranslations } from "next-intl"

const Footer = () => {
  const footer = useTranslations('footer')
  return (
    <div className="w-full  text-[.7rem] md:text-base py-8 text-gray-300 flex justify-center items-center bg-[#000000] ">
        <p>{footer('title')}</p>
    </div>
  )
}

export default Footer