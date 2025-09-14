import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const AgeSelection = () => {
  const [selectedAge, setSelectedAge] = useState(34);
  const pickerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Initialize the number picker
    if (pickerRef.current) {
      const defaultNum = pickerRef.current.children[33]; // Start at 34
      if (defaultNum) {
        pickerRef.current.scrollTo({
          left: defaultNum.offsetLeft - pickerRef.current.clientWidth / 2 + defaultNum.offsetWidth / 2,
          behavior: "instant"
        });
      }
      updateNumberStyles();
    }
  }, []);

  const updateNumberStyles = () => {
    if (!pickerRef.current) return;
    
    const numbers = pickerRef.current.children;
    const center = pickerRef.current.scrollLeft + pickerRef.current.clientWidth / 2;

    for (let i = 0; i < numbers.length; i++) {
      const num = numbers[i];
      const rectCenter = num.offsetLeft + num.offsetWidth / 2;
      const dist = Math.abs(center - rectCenter);
      const maxDist = pickerRef.current.clientWidth / 3;
      
      // Clear previous styles
      num.classList.remove('text-6xl', 'font-bold', 'text-white', 'opacity-100', 'text-shadow-lg'); // Changed from text-5xl to text-6xl
      num.classList.remove('text-4xl', 'font-normal', 'text-[#888]', 'opacity-80'); // Changed from text-3xl to text-4xl
      
      if (dist < 10) {
        // CENTER NUMBER STYLES - Adjust these classes to change the size of the selected number:
        // text-6xl = 4rem (64px) - Change to text-7xl (5rem/80px) for larger or text-5xl (3rem/48px) for smaller
        // font-bold = bold weight
        num.classList.add('text-6xl', 'font-bold', 'text-white', 'opacity-100', 'text-shadow-lg'); // Increased to text-6xl
        setSelectedAge(parseInt(num.textContent));
      } else if (dist < maxDist * 0.5) {
        // ADJACENT NUMBER STYLES - Adjust these classes to change the size of adjacent numbers:
        // text-4xl = 2.25rem (36px) - Change to text-5xl (3rem/48px) for larger or text-3xl (1.875rem/30px) for smaller
        // font-normal = regular weight
        num.classList.add('text-4xl', 'font-normal', 'text-[#888]', 'opacity-80'); // Increased to text-4xl
      }
    }
  };

  const snapToCenter = () => {
    if (!pickerRef.current) return;
    
    const numbers = pickerRef.current.children;
    const center = pickerRef.current.scrollLeft + pickerRef.current.clientWidth / 2;
    let closest = null;
    let closestDist = Infinity;

    for (let i = 0; i < numbers.length; i++) {
      const num = numbers[i];
      const rectCenter = num.offsetLeft + num.offsetWidth / 2;
      const dist = Math.abs(center - rectCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closest = num;
      }
    }

    if (closest) {
      pickerRef.current.scrollTo({
        left: closest.offsetLeft - pickerRef.current.clientWidth / 2 + closest.offsetWidth / 2,
        behavior: "smooth"
      });
    }
  };

  const handleScroll = () => {
    requestAnimationFrame(updateNumberStyles);
  };

  const handleScrollEnd = () => {
    setTimeout(snapToCenter, 150);
  };

  const handleSubmit = () => {
    if (selectedAge) {
      localStorage.setItem("user_age", selectedAge.toString());
      navigate("/feel-yourself"); // Update this to your actual route
    } else {
      alert("Please select your age before proceeding.");
    }
  };

  const handleBack = () => {
    navigate("/name-input"); // Update this to your actual back route
  };

  return (
    <div className="flex justify-center items-stretch h-screen bg-[#3a3a3a] font-['Inter',_'Helvetica_Neue',_Arial,_sans-serif]">
      {/* Card container */}
      <div className="w-full max-w-[420px] h-screen flex flex-col">
        {/* Top section */}
        <div className="bg-[#f4f0de] flex-1 p-6 flex flex-col relative">
          {/* Progress dots */}
          <div className="progress-container flex justify-start mb-5">
            <div className="progress flex gap-1.5">
              {[...Array(10)].map((_, index) => (
                <span
                  key={index}
                  className={`w-1.5 h-1.5 rounded-full border border-black ${
                    index === 1 ? "bg-black" : "bg-transparent"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Back button */}
          <button
            onClick={handleBack}
            className="self-start bg-none border-none cursor-pointer w-6 h-6 flex items-center justify-center p-0 ml-1"
          >
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <path d="M15 18L9 12L15 6" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          {/* Question text */}
          <h1 className="text-[1.8rem] leading-snug font-normal text-[#111] mt-auto mb-auto text-center">
            How old are you<br />feeling today?
          </h1>
        </div>

        {/* Bottom section */}
        <div className="bg-[#181818] flex-1 flex flex-col items-center p-6 overflow-hidden relative">
          <p className="text-[#ccc] mb-8 text-sm">Swipe to select</p>
          
          {/* Number Picker */}
          <div className="number-picker-container w-full relative h-56 overflow-hidden"> {/* Increased height to h-56 to accommodate larger numbers */}
            <div
              ref={pickerRef}
              className="number-picker flex overflow-x-scroll scroll-snap-x-mandatory scrollbar-hidden w-full h-full items-center"
              onScroll={() => {
                handleScroll();
                handleScrollEnd();
              }}
            >
              {Array.from({ length: 100 }, (_, i) => i + 1).map((number) => (
                <div
                  key={number}
                  // DEFAULT NUMBER STYLES - Adjust text-3xl to change the base size of all numbers:
                  // text-3xl = 1.875rem (30px) - Change to text-4xl (2.25rem/36px) for larger or text-2xl (1.5rem/24px) for smaller
                  className="number flex-[0_0_33.33%] text-center text-2xl font-light text-[#444] opacity-60 scroll-snap-center transition-all duration-300 ease-in-out"
                  style={{ fontFamily: "'JUST Sans'" }}
                >
                  {number}
                </div>
              ))}
            </div>
          </div>

          {/* Next Button */}
          <button
            onClick={handleSubmit}
            className="absolute right-5 bottom-16 bg-[#2a2a2a] border border-[#444] py-2 px-3.5 rounded cursor-pointer text-white transition-colors duration-300 ease-in-out hover:bg-[#444] flex items-center justify-center"
          >
            <span className="text-[1.2rem] leading-none">→</span>
          </button>
        </div>
      </div>

      {/* Custom styles */}
      <style>{`
        .scrollbar-hidden::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hidden {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scroll-snap-x-mandatory {
          scroll-snap-type: x mandatory;
        }
        .scroll-snap-center {
          scroll-snap-align: center;
        }
        .text-shadow-lg {
          text-shadow: 0 0 15px rgba(255, 255, 255, 0.3);
        }
      `}</style>
    </div>
  );
};

export default AgeSelection;