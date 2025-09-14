import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import continueImage from "../assets/img/continue.png";
import maslowImage from "../assets/img/black-hire01.png";
import cantrilImage from "../assets/img/lader.png";

const ShapeBalance = () => {
  const [selectedOption, setSelectedOption] = useState(null);
  const navigate = useNavigate();

  const handleOptionClick = (option) => {
    console.log("Selected:", option);
    setSelectedOption(option);
  };

  const handleContinue = () => {
    console.log("Continue clicked, selectedOption =", selectedOption);
    if (!selectedOption) {
      alert("Please select an option first!");
      return;
    }
    navigate('/maslow-hierarchy'); // ✅ Navigate to next page if selected
  };

  const handleClose = () => {
    navigate('/welcome');
  };

  return (
    <div className="min-h-screen bg-[#1c1a1a] text-[#EFEBDA] font-sans flex flex-col justify-center items-center relative p-4">
      {/* Close Button */}
      <button
        onClick={handleClose}
        className="absolute top-4 right-4 text-[#EFEBDA] text-2xl cursor-pointer w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 z-10"
      >
        &times;
      </button>

      {/* Main Container */}
      <div className="flex flex-col justify-between items-center text-center w-full max-w-md min-h-[85vh] py-4 mt-1">
        
        {/* Title */}
        <h1 className="text-2xl mt-0 font-bold mb-1 lowercase text-[#EFEBDA]">
          what shapes
          <br />
          balance.
        </h1>

        {/* Options Section */}
        <div className="flex gap-4 justify-center items-start flex-wrap mb-40">
          
          {/* Option 1 - Maslow */}
          <div 
            className={`flex flex-col items-center cursor-pointer transition-all duration-200 ease-in-out ${
              selectedOption === 'maslow' ? 'scale-105' : ''
            }`}
            onClick={() => handleOptionClick('maslow')}
          >
            <div className={`w-30 h-30 border flex items-center justify-center bg-[#1c1a1a] p-4 rounded transition-all duration-200 ease-in-out ${
              selectedOption === 'maslow' 
                ? 'shadow-[0_0_12px_rgba(255,215,92,0.8)] border-2 border-[rgba(255,215,92,0.9)]' 
                : 'border-[#ccbfbf]'
            } hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(255,255,255,0.15)]`}>
              <img 
                src={maslowImage} 
                alt="Maslow's hierarchy" 
                className="w-full h-full object-contain"
              />
            </div>
            <p className="text-[#EFEBDA] text-sm font-medium mt-2 text-center lowercase">
              maslow's hierarchy
              <br />
              of needs
            </p>
          </div>

          {/* Option 2 - Cantril */}
          <div 
            className={`flex flex-col items-center cursor-pointer transition-all duration-200 ease-in-out ${
              selectedOption === 'cantril' ? 'scale-105' : ''
            }`}
            onClick={() => handleOptionClick('cantril')}
          >
            <div className={`w-30 h-30 border flex items-center justify-center bg-[#1c1a1a] p-4 rounded transition-all duration-200 ease-in-out ${
              selectedOption === 'cantril' 
                ? 'shadow-[0_0_12px_rgba(255,215,92,0.8)] border-2 border-[rgba(255,215,92,0.9)]' 
                : 'border-[#ccbfbf]'
            } hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(255,255,255,0.15)]`}>
              <img 
                src={cantrilImage} 
                alt="The Cantril Ladder" 
                className="w-full h-full object-contain"
              />
            </div>
            <p className="text-[#EFEBDA] text-sm font-medium mt-2 text-center lowercase">
              the cantril ladder
            </p>
          </div>
        </div>

        {/* Continue Button */}
        <button
          onClick={handleContinue}
          className="bg-transparent border-none cursor-pointer mt-4"
        >
          <img
            src={continueImage}
            alt="Continue"
            className="mx-auto"
            style={{ 
              width: "150px",
              height: "auto",
              transition: "transform 0.15s ease",
              display: "block",
              cursor: "pointer"
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"}
            onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
            onMouseDown={(e) => e.currentTarget.style.transform = "scale(0.98)"}
            onMouseUp={(e) => e.currentTarget.style.transform = "scale(1.05)"}
          />
        </button>
      </div>
    </div>
  );
};

export default ShapeBalance;
