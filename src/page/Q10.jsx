import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Q10 = () => {
    const [selectedOption, setSelectedOption] = useState(null);
    const navigate = useNavigate();

    const options = [
        { value: "structure", label: "Structure" },
        { value: "spontaneity", label: "Spontaneity" },
        { value: "reflection", label: "Reflection" },
        { value: "action", label: "Action" },
        { value: "rest", label: "Rest" }
    ];

    const handleOptionClick = (value) => {
        setSelectedOption(value);

        // Save to localStorage
        localStorage.setItem("user_q8", value);

        // Navigate after a short delay to show selection
        setTimeout(() => {
            navigate("/loading"); // Update this to your actual next route
        }, 400);
    };

    const handleBack = () => {
        navigate("/q8"); // Update this to your actual back route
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
                                    className={`w-1.5 h-1.5 rounded-full border border-black ${index <= 7 ? "bg-black" : "bg-transparent" // First 8 dots are active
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
                            <path d="M15 18L9 12L15 6" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>

                    {/* Question text */}
                    <h1 className="text-[1.8rem] leading-snug font-normal text-[#111] mt-auto mb-auto">
                        what best describes <br />
                        your current <br />
                        relationship status?
                    </h1>
                </div>

                {/* Bottom section */}
                <div className="bg-[#181818] flex-1 flex flex-col items-center p-6">
                     <p className="text-[#ccc] mb-8 text-sm">Select one option</p>
                    <div className="options-container w-full flex flex-col gap-3">
                        {options.map((option) => (
                            <div
                                key={option.value}
                                onClick={() => handleOptionClick(option.value)}
                                className={`option bg-[#000] border border-[#ffff] rounded-xl py-3.5 px-4 text-white text-base font-normal cursor-pointer transition-all duration-200 ease-in-out text-center ${selectedOption === option.value
                                    ? "bg-[#f4f0de] text-[#111] border-[#d4d0c0] shadow-lg"
                                    : "hover:bg-[#333]"
                                    }`}
                            >
                                {option.label}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Q10;