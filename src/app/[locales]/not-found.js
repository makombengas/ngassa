"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  const t = useTranslations("NotFound");

  return (
    <main className="p-4 min-h-screen space-y-8 flex justify-center items-center flex-col">
         <div className="relative mb-8">
      <h1 className="absolute  -bottom-24 md:-bottom-35 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-red-500 md:text-[12rem] font-extrabold font-stretch-condensed text-9xl ">404</h1>
          {/* Assurez-vous que le chemin de votre SVG est correct */}
          <Image
            src="/images/404/notFound.png" // Chemin vers votre image SVG
            alt="Page non trouvée"
            width={400} // Ajustez la largeur selon vos besoins
            height={400} // Ajustez la hauteur selon vos besoins
            priority
            className="w-[200px] object-cover h-[200px] z-20  md:w-[400px] md:h-full"
          />
        </div>
      <span className="text-center text-3xl">{t("title")}</span>
      <p className="text-center font-light text-xl">{t("description")}</p>
      <Link className="px-6 py-3 hover:bg-[#3e2315] transition ease-in-out delay-75 duration-300 bg-[#E97132] text-white font-semibold rounded-md" href="/">{t("homeButton")}</Link>

      
   
    </main>
  );
}
