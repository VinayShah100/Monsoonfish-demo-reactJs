import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import continueImage from "../assets/img/start-ur.png";
import ladderImage from "../assets/img/lader.png";

const CantrilLadder = () => {
  const navigate = useNavigate();
  const [activeAccordion, setActiveAccordion] = useState(null);

  const handleClose = () => {
    navigate("/shape-balance");
  };

  const handleContinue = () => {
    navigate("/name-input"); // Update this to your actual route
  };

  const toggleAccordion = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  const accordionItems = [
    {
      title: "Subjective Measure",
      content: "Basic survival needs: air, water, food, shelter, sleep, clothing, reproduction."
    },
    {
      title: "Relative Scale",
      content: "Personal security, employment, resources, health, property."
    },
    {
      title: "Widely Used",
      content: "Friendship, intimacy, family, sense of connection."
    }
  ];

  return (
    <div className="min-h-screen bg-[#000] text-[#EFEBDA] relative overflow-x-hidden flex justify-center items-start pt-16 pb-32 px-4" style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}>
      {/* Close Button */}
      <button
        onClick={handleClose}
        className="absolute top-4 right-4 text-[#EFEBDA] text-2xl cursor-pointer w-10 h-10 flex items-center justify-center rounded-full transition-colors duration-300 hover:bg-white/10 z-20"
        onMouseOver={(e) => e.target.style.background = "rgba(255, 255, 255, 0.08)"}
        onMouseOut={(e) => e.target.style.background = "none"}
        style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
      >
        &times;
      </button>

      <div className="max-w-md w-full flex flex-col gap-6 relative z-5">
        {/* Header Section */}
        <div className="header relative text-left p-3">
          <div 
            className="absolute top-[-40px] right-[-120px] w-72 h-72 opacity-50 pointer-events-none z-0"
            style={{
              backgroundImage: `url(${ladderImage})`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center top',
              backgroundSize: 'contain'
            }}
          />
          <h1 className="text-2xl font-normal mb-2 lowercase text-white leading-tight relative z-1">
            the cantril<br />ladder
          </h1>
          <p className="text-[#ddd] text-sm leading-relaxed relative z-1">
            The Cantril Ladder shows how we grow from awareness to mastery.
            It starts with recognizing our patterns, habits and strengths, then moves to deliberate practice,
            reflection and refinement, where small, consistent actions build skill and confidence.
          </p>
        </div>

        {/* How it works section */}
        <div>
          <h2 className="text-xl font-normal mb-3 text-white lowercase">how it works?</h2>
          <div className="accordion flex flex-col gap-3">
            {accordionItems.map((item, index) => (
              <div 
                key={index} 
                className={`accordion-item border border-[#666] rounded-md overflow-hidden bg-[#1a1a1a] ${
                  activeAccordion === index ? 'active' : ''
                }`}
              >
                <div 
                  className="accordion-header cursor-pointer p-3 flex justify-between items-center text-sm font-medium lowercase hover:bg-[#222]"
                  onClick={() => toggleAccordion(index)}
                >
                  <span>{item.title}</span>
                  <span 
                    className={`arrow w-3 h-3 border-r-2 border-b-2 border-[#aaa] transition-transform duration-300 ml-2 ${
                      activeAccordion === index ? 'rotate-[-135deg]' : 'rotate-45'
                    }`}
                  />
                </div>
                <div 
                  className="accordion-content overflow-hidden transition-all duration-300"
                  style={{
                    maxHeight: activeAccordion === index ? '400px' : '0',
                    padding: activeAccordion === index ? '0 12px' : '0'
                  }}
                >
                  <p className="text-[#ccc] text-sm my-3">{item.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Continue Button - Image version */}
        <div className="fixed bottom-16 left-1/2 transform -translate-x-1/2 z-10">
          <button
            onClick={handleContinue}
            className="bg-transparent border-none cursor-pointer p-0"
            style={{
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif"
            }}
          >
            <img
              src={continueImage}
              alt="Start your journey"
              className="w-40 h-auto transition-transform duration-150 ease-in-out"
              onMouseOver={(e) => e.target.style.transform = "scale(1.05)"}
              onMouseOut={(e) => e.target.style.transform = "scale(1)"}
              onMouseDown={(e) => e.target.style.transform = "scale(0.98)"}
              onMouseUp={(e) => e.target.style.transform = "scale(1.05)"}
            />
          </button>
        </div>
      </div>

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 600px) {
          .max-w-md {
            max-width: 95%;
          }
          .header h1 {
            font-size: 1.3rem;
          }
          .header p {
            font-size: 0.85rem;
            line-height: 1.2rem;
          }
          .absolute.top-[-40px].right-[-120px] {
            top: -20px;
            right: -60px;
            width: 180px;
            height: 180px;
          }
          .accordion-header {
            font-size: 0.85rem;
            padding: 10px;
          }
          .accordion-content p {
            font-size: 0.8rem;
          }
        }

        @media (min-width: 601px) and (max-width: 900px) {
          .header h1 {
            font-size: 1.45rem;
          }
          .header p {
            font-size: 0.9rem;
          }
          .absolute.top-[-40px].right-[-120px] {
            top: -30px;
            right: -90px;
            width: 240px;
            height: 240px;
          }
          .accordion-header {
            font-size: 0.9rem;
            padding: 11px;
          }
          .accordion-content p {
            font-size: 0.85rem;
          }
        }
      `}</style>
    </div>
  );
};

export default CantrilLadder;