'use client';


import { Link, usePathname } from '@/i18n/navigation';


export default function CustomLink({ href, setOpen, children, ...props }) {
  const pathname = usePathname();
  const isAnchor = href.startsWith('#');
  
  return (
    <Link
    
      href={isAnchor ? pathname + href : href}
      scroll={false}
      {...props}
      onClick={(e) => {
        if (isAnchor) {
          e.preventDefault();
          const targetId = href.substring(1);
          const element = document.getElementById(targetId);
          setOpen(false);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            window.history.pushState({}, '', `${pathname}${href}`);
            
          }
        }
      }}
    >
      {children}
    </Link>
  )};