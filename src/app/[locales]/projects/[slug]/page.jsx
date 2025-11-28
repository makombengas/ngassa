'use client';

import { Link } from '@/i18n/navigation';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { useState, use } from 'react';
import { useTranslations } from 'next-intl';
export default function ProjectsPage({ params }) {
  const { slug } = use(params);
  const [openProduct, setOpenProduct] = useState(null);
  const projects = useTranslations('projects');
  const carouselData = projects.raw('carouselData');

  // Enlever '/projects/' de l'URL avant de comparer
  const project = carouselData.find((project) => {
    const projectSlug = project.slug.replace('/projects/', '');
    return projectSlug === slug;
  });

  if (!project) {
    notFound();
  }
  const handleProduct = (id) => {
    const product = project.projectCategoryData.find((item) => item.id === id);
    console.log(product);
    setOpenProduct(product);
  };
  return (
    <div className='w-full py-16 md:py-32 h-fit'>
      <div className='w-full h-full flex gap-4  justify-center items-center flex-col'>
        <h1 className='text-3xl px-4 md:text-5xl text-center uppercase text-[#1A1E29] font-bold'>
          {project.title}
        </h1>
        <p className='text-sm px-4 md:text-2xl fint-thin text-center text-[#1A1E29]'>
          {project.subtitle}
        </p>
        <p className='text-gray-500  text-sm px-4 md:text-2xl font-thin text-center '>
          {project.description}
        </p>
        <div className='mt-5 md:px-4 flex flex-col md:flex-row justify-center items-center w-full mx-auto max-w-7xl gap-4 h-full'>
          {/* <Image
            src={project.image}
            className='w-fit h-[70vh] object-cover'
            width={1500}
            height={1500}
            alt='image banner'
          /> */}
          {/* different project */}
          <div className='px-4 md:px-0 gap-4 grid grid-cols-1 md:grid-cols-3  w-full h-full'>
            {project.projectCategoryData.map((data, index) => (
              <div key={data.id} className='  relative'>
                <Image
                  src={data.image}
                  className='w-full h-full object-contain'
                  width={1500}
                  height={1500}
                  alt='image banner'
                />
                <div className='group  opacity-100 transition-opacity ease-in-out delay-75 duration-800    flex   w-full h-full justify-center items-center absolute top-1/2 left-1/2 bg-black/50 transform -translate-x-1/2 -translate-y-1/2 text-white text-center'>
                  <div className='relative flex flex-col justify-center items-center gap-2.5'>
                    <span
                      onClick={() => handleProduct(data.id)}
                      className='group-hover:border-2 group-hover:bg-[#E97132]/30 p-16 cursor-pointer group-hover:scale-125 transition-scale ease-in-out delay-75 duration-500   group-hover:border-[#E97132] group-hover:rounded-full w-10 h-10 flex justify-center items-center  text-7xl'>
                      +
                    </span>
                  </div>
                </div>
                {openProduct && (
                  <div className='fixed top-0 left-0  h-screen w-screen bg-[#fff]   flex justify-center items-center '>
                    <span
                      className='border-1 p-2 w-8 h-8 xl:w-12 xl:h-12 rounded-full flex justify-center items-center bg-white   absolute top-18 z-4 md:top-25 right-4 md:right-18 cursor-pointer md:text-xl xl:text-2xl'
                      onClick={() => setOpenProduct(false)}>
                      X
                    </span>
                    <div className='relative w-full bg-white   flex flex-col justify-center items-center gap-2.5 '>
                      <div className=' absolute bg-[#1A1E29]  top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2   w-full h-full flex flex-col justify-center items-center gap-4'>
                      <div className="  grid grid-cols-1 md:grid-cols-2 gap-4">
                          <Image
                          src={openProduct.image}
                          className='rounded-md w-full h-[48vh] md:h-[70vh] object-contain'
                          width={1500}
                          height={1500}
                          alt='image banner'
                        />

                        <div className='w-full h-full flex flex-col justify-center items-center gap-4'>
                          <h1 className='mt-5 text-2xl text-center  md:text-4xl  xl:text-7xl font-bold'>
                            {openProduct.title}
                          </h1>
                          <p className='mt-1.5 md:mt-5 px-[2.5rem] md:px-0 max-w-5xl mx-auto  text-center text-sm md:text-xl'>
                            {openProduct.subtitle}
                          </p>
                          {project.id !== 0 && (
                            <Link
                              target='_blank'
                              href={openProduct.url}
                              className='mt-5 cursor-pointer text-sm md:text-base lg:text-md xl:text-xl px-4 py-2 rounded-md bg-[#1A1E29] hover:bg-[#E97132] transition ease-in-out delay-75 duration-300 hover:text-[#1A1E29] text-white'>
                              {openProduct.btn}
                            </Link>
                          )}
                        </div>
                      </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
