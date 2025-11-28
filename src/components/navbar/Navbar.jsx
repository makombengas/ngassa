'use client';

import { navigation } from '@/data/data';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import SelectLang from './selectLang/SelectLang';
import { usePathname, useRouter } from 'next/navigation';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [bgColor, setBgColor] = useState(false);
  const navigation = useTranslations('Nav');
  const nav = navigation.raw('navArray');
  const [openLang, setOpenLang] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  
  // Vérifier si nous sommes sur la page d'accueil
  const isHomePage = !pathname.includes('/projects/');

  // Handle smooth scrolling or navigation to another page
  const handleNavClick = async (e, href) => {
    e.preventDefault();
    const targetId = href.substring(1);
    
    // Si nous ne sommes pas sur la page d'accueil, redirigez d'abord vers celle-ci
    if (!isHomePage) {
      // Extrait la partie langue de l'URL actuelle (ex: 'fr')
      const langSegment = pathname.split('/')[1];
      router.push(`/${langSegment}#${targetId}`);
      
      return;
    }
    
    // Si nous sommes déjà sur la page d'accueil, faites défiler jusqu'à l'ancre
    const element = document.getElementById(targetId);

    if (element) {
      try {
        setActiveSection(`#${targetId}`);

        await new Promise((resolve) => {
          element.scrollIntoView({ behavior: 'smooth' });
          setTimeout(resolve, 1000); // Temps estimé pour l'animation
        });

        window.history.pushState(null, '', `#${targetId}`);
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }
  const handleBgColor = () => {
  
    if (window.scrollY >= 80) {
      setBgColor(true);
    } else {
      setBgColor(false);
    }
  };

  // Update active section based on URL hash
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || '#home';
      setActiveSection(hash);
    };

    handleHashChange(); // Set initial value
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  // Monitor scroll to update active section (seulement sur la page d'accueil)
  useEffect(() => {
    if (!isHomePage) return;
    
    const handleScroll = () => {
      const sections = nav.map((item) => item.url.substring(1));

      const currentSection = sections.find((section) => {
        const element = document.getElementById(section);
        if (!element) return false;

        const rect = element.getBoundingClientRect();
        return rect.top <= 100 && rect.bottom >= 100;
      });

      if (currentSection && `#${currentSection}` !== activeSection) {
        setActiveSection(`#${currentSection}`);
        // Update URL without scroll
        window.history.replaceState(null, '', `#${currentSection}`);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeSection, nav, isHomePage]);

  useEffect(() => {
    window.addEventListener('scroll', handleBgColor);
    return () => {
      window.removeEventListener('scroll', handleBgColor);
    };
  }, [bgColor]);

  return (
    <div
      className={`fixed w-full z-5   ${
        bgColor
          ? 'bg-gradient-to-r from-[#E97132] to-[#E97132]'
          : ' bg-gradient-to-r from-[#E97132] to-[#E97132]'
      }  `}>
      <div className=' w-full  '>
        <div className='py-1.5 px-4 2xl:px-4 relative w-full flex items-center justify-between'>
          <Link onClick={() => setOpen(false)} href={`/${pathname.split('/')[1]}`} className='relative z-10 '>
            <div
              className={`transition-colors duration-300 ease-in-out w-8 h-8  md:w-12 md:h-12 rounded-md ${
                open ? 'bg-white   ' : ' bg-white'
              }`}
            />
            <span className='absolute top-0 right-0 w-1.5 h-1.5 md:w-3 md:h-3 bg-[#1A1E29]'></span>
            <h1 className=' text-2xl   md:text-3xl font-extrabold absolute top-1/2 -translate-x-1/2 -translate-y-1/2 left-1/2'>
              N
            </h1>
          </Link>
          <div
            className={`   ${
              open
                ? 'flex  absolute md:static justify-center md:justify-end  gap-4  top-0 left-0 w-full h-screen md:h-auto bg-[#E97132] md:bg-transparent items-center flex-col md:flex-row '
                : 'w-full gap-4 hidden md:flex justify-center items-center flex-col md:justify-end md:flex-row '
            }`}>
            {nav.map((item) => (
              <Link
                onClick={(e) => {
                  handleNavClick(e, item.url), setOpen(false);
                }}
                key={item.id}
                href={item.url}
                className={`font-medium text-lg  md:text-[.75rem] lg:text-[.85rem]   2xl:text-lg   uppercase ${
                  activeSection === item.url
                    ? 'underline underline-offset-6 md:underline-offset-22 hover:text-[#1A1E29]/60   text-white'
                    : 'text-[#1A1E29] hover:text-[#1A1E29]/60'
                } `}>
                {item.title}
              </Link>
            ))}
            <div
              onClick={() => setOpenLang(!openLang)}
              className='relative md:flex-col    bg-white cursor-pointer  p-1.5 px-4 md:flex items-center rounded-sm gap-2'>
              <SelectLang setOpenLang={setOpenLang} openLang={openLang} />
            </div>
          </div>

          <div
            className='block md:hidden relative z-10'
            onClick={() => setOpen(!open)}>
            <hr
              className={`w-6 h-[2px] my-1 z-10 border-none ${
                open
                  ? 'transition-rotate duration-300 ease-linear  bg-[#1A1E29] z-10 rotate-45 translate-y-1/2 '
                  : 'transition-rotate duration-300 ease-linear bg-[#1A1E29]'
              }`}
            />
            <hr
              className={` w-6 h-[2px] my-1 z-10 border-none ${
                open
                  ? 'transition-rotate duration-300 ease-linear translate-y-1/2 absolute top-0 bg-[#1A1E29] z-10 -rotate-45 '
                  : 'transition-rotate duration-300 ease-linear bg-[#1A1E29]'
              }`}
            />
            <hr
              className={`w-6 h-[2px] my-1 z-10 border-none ${
                open
                  ? 'transition-opacity duration-300 ease-linear bg-[#1A1E29] z-10 opacity-0 '
                  : ' transition-opacity duration-300 ease-linear bg-[#1A1E29]'
              }`}
            />
          </div>
        </div>
      </div>
      <div 
      onClick={handleTop }
      className={`cursor-pointer -z-10  ${bgColor ? "fixed bottom-5 flex justify-center ring-1 rounded-sm items-center right-4 p-2 w-8 h-8 md:w-12 md:h-12 bg-white":"hidden"}  `} >
        <span className="rotate-180 mt-2 text-2xl  md:text-3xl">
          v
        </span>
      </div>

    </div>
  );
};

export default Navbar;