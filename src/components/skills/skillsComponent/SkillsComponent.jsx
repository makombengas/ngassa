'use client';

import Image from 'next/image';


const SkillsComponent = ({skills}) => {
 
  return (
    <div className='  group mx-auto max-w-md    text-white rounded-md border-[.5px]  border-[#dec6b9] w-full transition ease-in-out delay-75 duration-300 hover:border-2  hover:border-[#E97132] '>
      <div className="group-hover:bg-[#E97132]/5 h-full w-full py-6 px-4 transition ease-in-out delay-75 duration-500  group-hover:backdrop-blur-md  flex justify-center items-center flex-col gap-4">
        <div className='w-full flex justify-center items-center flex-col gap-4 xl:px-6'>
        <Image
          src={skills.image}
          className=' w-[3rem] xl:w-[5rem] h-full  object-cover'
          width={200}
          height={200}
          alt='image banner'
        />
        <span className='text-[1rem]  md:text-[1.5rem] lg:leading-14 lg:text-[1rem] xl:text-[1.5rem] font-bold '>
          {skills.title}
        </span>
      </div>
      <div className='  w-full h-7 bg-[#1A1E29] transition ease-in-out delay-75 duration-1500 border-[.5px] md:border-none md:group-hover:border-[.5px] border-[#E97132] rounded-full'>
        <div
          style={{ width: `${skills.progress}%` }}
          className={` flex justify-center items-center transition-all linear delay-75 duration-2000 h-full bg-[#E97132] md:bg-transparent  group-hover:bg-gradient-to-r from-[#E97132] via-[#fe7d37] to-[#fca679] rounded-full  `}>
         <p className="text-sm font-semibold md:text-base">
             {skills.progress}%
         </p>
        </div>
      </div>
      </div>
    </div>
  );
};

export default SkillsComponent;
