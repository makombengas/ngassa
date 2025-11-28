"use client"
import React, { useState, useEffect } from 'react';

const Typewriter = ({ words, typingSpeed = 150, deletingSpeed = 50, delayBetweenWords = 2000 }) => {
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout;

    const type = () => {
      const currentWord = words[currentIndex % words.length];
      
      if (isDeleting) {
        // Delete character
        setCurrentText(currentWord.substring(0, currentText.length - 1));
      } else {
        // Add character
        setCurrentText(currentWord.substring(0, currentText.length + 1));
      }

      if (!isDeleting && currentText === currentWord) {
        // Word is fully typed, start deleting after delay
        timeout = setTimeout(() => setIsDeleting(true), delayBetweenWords);
      } else if (isDeleting && currentText === '') {
        // Word is fully deleted, move to next word
        setIsDeleting(false);
        setCurrentIndex((currentIndex + 1) % words.length);
        timeout = setTimeout(type, typingSpeed);
      } else {
        // Continue typing or deleting
        timeout = setTimeout(type, isDeleting ? deletingSpeed : typingSpeed);
      }
    };

    timeout = setTimeout(type, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timeout);
  }, [currentText, currentIndex, isDeleting, words, typingSpeed, deletingSpeed, delayBetweenWords]);

  return <div className="w-full typer_container">
    <span className="text  text-[2rem]">{currentText}</span>
    
  </div>
};

export default Typewriter;