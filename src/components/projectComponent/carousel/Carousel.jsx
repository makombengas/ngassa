'use client'

import { useState, useEffect, useRef } from 'react';
import CardCarousel from '../cardCarousel/CardCarousel';

const Carousel = ({ carouselData }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [translateValue, setTranslateValue] = useState(0);
    const containerRef = useRef(null);
    const [windowWidth, setWindowWidth] = useState(0);

    // Handle window resize and initial width
    useEffect(() => {
        const handleResize = () => {
            setWindowWidth(window.innerWidth);
        };

        // Set initial width
        handleResize();

        // Add event listener
        window.addEventListener('resize', handleResize);

        // Cleanup
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    // Update translateValue when currentIndex or windowWidth changes
    useEffect(() => {
        if (containerRef.current) {
            const slideWidth = containerRef.current.offsetWidth / carouselData.length;
            const offset = windowWidth > 768 ? windowWidth / 4 : 0; // Center adjustment for desktop
            const newTranslateValue = -(currentIndex * slideWidth) + (windowWidth / 2 - slideWidth / 2);
            setTranslateValue(newTranslateValue);
        }
    }, [currentIndex, windowWidth, carouselData.length]);

    const nextSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % carouselData.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + carouselData.length) % carouselData.length);
    };
    
    return (
        <div className="relative w-full overflow-hidden">
            {/* Categories Names */}
            <div className="flex px-4 flex-wrap justify-center mt-4 gap-4">
                {carouselData.map((item, index) => (
                    <button
                        key={index}
                        className={`cursor-pointer text-xs md:text-sm px-4 py-2 rounded-md ${index === currentIndex ? 'bg-[#E97132] uppercase  transition-uppercase duration-300 ease-in-out ' : 'bg-gray-100 hover:bg-white/60 transition-colors duration-300 ease-in-out text-[#1A1E29]'}`}
                        onClick={() => setCurrentIndex(index)}
                    >
                        {item. categories}
                    </button>
                ))}
            </div>
            {/* Navigation buttons */}
            <div className="w-12 h-12 flex justify-center  items-center bg-[#E97132] rounded-full absolute z-2 top-[40%] md:top-1/2 left-4 xl:left-50 cursor-pointer transform -translate-y-1/2" onClick={prevSlide}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
            </div>
            
            <div className="w-12 h-12 flex justify-center items-center bg-[#E97132] rounded-full absolute z-2 top-[40%] md:top-1/2 xl:right-50 right-4 cursor-pointer transform -translate-y-1/2" onClick={nextSlide} id="next">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
            </div>
            
            {/* Carousel container with fixed centerpoint */}
            <div className="relative py-12 w-full overflow-hidden">
                <div 
                    ref={containerRef}
                    className="flex transition-transform duration-500 ease-in-out"
                    style={{
                        transform: `translateX(${translateValue}px)`,
                        width: `${carouselData.length * 100}%`
                    }}
                >
                    {carouselData.map((item, index) => {
                        const isActive = index === currentIndex;
                        
                        return (
                            <div 
                                key={item.id} 
                                className={`w-full md:w-1/3 flex-shrink-0 px-4 transition-all duration-500
                                    ${isActive ? 'opacity-100 scale-100 z-10' : 'opacity-50 scale-90 z-0'}`}
                                style={{
                                    width: `${100 / carouselData.length}%`
                                }}
                            >
                                <CardCarousel data={item} />
                            </div>
                        );
                    })}
                </div>
            </div>
            
     
        </div>
    );
};

export default Carousel;