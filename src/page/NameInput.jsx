import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const NameInput = () => {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (name.trim()) {
      localStorage.setItem("user_name", name.trim());
      navigate("/age-selection"); // Update this to your actual route
    } else {
      alert("Please enter your name first");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  const handleBack = () => {
    navigate("/cantril-ladder"); // Update this to your actual back route
  };

  return (
    <div className="flex justify-center items-stretch h-screen bg-[#121212] font-['Inter',_'Helvetica_Neue',_Arial,_sans-serif]">
      {/* Card container */}
      <div className="w-full max-w-[420px] h-screen flex flex-col">
        {/* Top section */}
        <div className="bg-[#f4f0de] flex-1 p-6 flex flex-col">
          {/* Progress dots */}
          <div className="flex gap-1.5 mb-8">
            {[...Array(10)].map((_, index) => (
              <span
                key={index}
                className={`w-1.5 h-1.5 rounded-full border border-black ${
                  index === 0 ? "bg-black" : "bg-transparent"
                }`}
              />
            ))}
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
          <h1 className="text-[1.8rem] leading-snug font-normal text-[#111] mt-auto mb-auto">
            What should<br />we call you?
          </h1>
        </div>

        {/* Bottom section */}
        <div className="bg-[#181818] flex-1 p-6 flex items-start relative">
          <div className="relative w-full">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter Name"
              className="w-full bg-transparent py-2.5 text-base font-light text-white placeholder:text-[#bbb] placeholder:font-light focus:outline-none border-b border-[#aaa] focus:border-b-white"
            />
            <button
              onClick={handleSubmit}
              className="absolute right-0 bottom-[-210px] bg-[#2a2a2a] border border-[#444] py-2 px-3.5 rounded cursor-pointer text-white transition-colors duration-300 ease-in-out hover:bg-[#444] flex items-center justify-center"
            >
              <span className="text-[1.2rem] leading-none">→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NameInput;