import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";

export default function BalancePage() {
  const [fadeOut, setFadeOut] = useState(false);
  const navigate = useNavigate();

  // Particle creation
  const createParticles = useCallback(() => {
    const particlesContainer = document.getElementById("particles");
    if (!particlesContainer) return;
    const particleCount = window.innerWidth > 1024 ? 70 : window.innerWidth > 640 ? 50 : 25;
    particlesContainer.innerHTML = "";
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement("div");
      particle.className = "particle";
      particle.style.left = Math.random() * 100 + "%";
      particle.style.animationDelay = Math.random() * 15 + "s";
      particle.style.animationDuration = Math.random() * 10 + 10 + "s";
      particlesContainer.appendChild(particle);
    }
  }, []);

  useEffect(() => {
    createParticles();
    
    // Navigate to next page after a short delay
    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => {
        navigate("/welcome");
      }, 500);
    }, 2000); // Show for 2 seconds then navigate

    let resizeTimeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(createParticles, 250);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(timer);
    };
  }, [createParticles, navigate]);

  return (
    <div
      className={`relative flex min-h-screen w-full items-center justify-center bg-[#2a2a2a] overflow-hidden transition-opacity duration-500 ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Particles */}
      <div id="particles" className="absolute inset-0 z-0 overflow-hidden" />

      {/* Main Content */}
      <div className="relative z-10 max-w-[95vw] sm:max-w-[90vw] text-center px-2 sm:px-4">
        <div className="relative flex min-h-[50vh] sm:min-h-[60vh] items-center justify-center px-4 sm:px-12">
          <h1 className="text-white font-light uppercase tracking-[0.5em] text-[clamp(2.5rem,8vw,8rem)] font-['Helvetica Neue'] leading-tight">
            BʌLʌNCE
          </h1>
        </div>
      </div>

      {/* Particle styles */}
      <style>{`
        .particle {
          position: absolute;
          width: 2px;
          height: 2px;
          background: rgba(255, 255, 255, 0.08);
          border-radius: 50%;
          animation: float 15s infinite linear;
        }
        @keyframes float {
          0% {
            transform: translateY(100vh) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-10px) translateX(100px);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}