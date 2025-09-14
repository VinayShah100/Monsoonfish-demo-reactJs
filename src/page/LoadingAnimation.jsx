import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const LoadingAnimation = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to dashboard after 1 second
    const timer = setTimeout(() => {
      navigate("/results"); // Update this to your actual dashboard route
    }, 1000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex items-center justify-center h-screen bg-[#111]">
      <div className="loader text-center">
        <div className="seesaw relative w-[260px] h-[120px] mx-auto mb-5">
          {/* Fulcrum */}
          <div className="fulcrum absolute left-1/2 bottom-[33px] transform -translate-x-1/2 z-10 w-10 h-12 flex justify-center">
            <div className="fulcrum-body w-full h-full bg-black relative border-2 border-[#e9e6d6] border-t-0 box-border"
                 style={{ transform: 'perspective(10px) rotateX(5deg)' }}>
              <div className="absolute top-[-3px] left-[-3px] right-[-3px] h-1.5 bg-[#e9e6d6] rounded-sm"></div>
            </div>
          </div>

          {/* Beam wrapper rotates around the center */}
          <div className="beam-wrap absolute top-9 left-0 w-full h-0.5 origin-center animate-tilt">
            {/* The horizontal beam */}
            <div className="beam absolute left-[5%] w-[90%] h-0.5 bg-[#e9e6d6]"></div>
            
            {/* Ball rolling on top */}
            <div className="ball absolute top-[-10px] left-[10%] w-4.5 h-4.5 bg-[#b6eaff] rounded-full animate-roll"></div>
          </div>
        </div>

        {/* Text styling */}
        <div className="text text-[#e0e0e0] text-sm tracking-wider leading-relaxed text-center font-medium uppercase">
          SMALL PAUSES MATTER<br />
          TO BUILD CLARITY
        </div>
      </div>

      {/* Custom styles */}
      <style>{`
        @keyframes tilt {
          0% { transform: rotate(8deg); }
          50% { transform: rotate(-8deg); }
          100% { transform: rotate(8deg); }
        }
        @keyframes roll {
          0%   { left: 10%; transform: rotate(0deg); }
          50%  { left: 75%; transform: rotate(360deg); }
          100% { left: 10%; transform: rotate(720deg); }
        }
        .animate-tilt {
          animation: tilt 2s infinite ease-in-out;
        }
        .animate-roll {
          animation: roll 2s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default LoadingAnimation;