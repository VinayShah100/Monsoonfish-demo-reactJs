import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import faceImage from "../assets/img/face02.png";
import continueImage from "../assets/img/continue.png";

const WelcomePage = () => {
  const headSvgRef = useRef(null);
  const continueBtnRef = useRef(null);
  const closeBtnRef = useRef(null);
  const navigate = useNavigate();

  // Gradient 1 (original glow)
  const [gradX] = useState(40);
  const [gradY] = useState(40);
  const [gradIntensity] = useState(40);
  const [gradBrightness] = useState(0.2);

  // Gradient 2 (copy glow)
  const [gradX2] = useState(40);
  const [gradY2] = useState(35);
  const [gradIntensity2] = useState(20);
  const [gradBrightness2] = useState(0.1);

  const applyBrightness = (hex, brightness) => {
    const c = parseInt(hex.slice(1, 7), 16);
    let r = Math.min(255, Math.round(((c >> 16) & 255) * brightness));
    let g = Math.min(255, Math.round(((c >> 8) & 255) * brightness));
    let b = Math.min(255, Math.round((c & 255) * brightness));
    return `rgb(${r},${g},${b})`;
  };

  useEffect(() => {
    const continueBtn = continueBtnRef.current;
    const closeBtn = closeBtnRef.current;
    const headSvg = headSvgRef.current;

    const handleContinueClick = function () {
      this.style.transform = "scale(0.98)";
      setTimeout(() => {
        this.style.transform = "";
        navigate("/shape-balance");
      }, 150);
    };

    const handleCloseClick = function () {
      document.body.style.transition = "opacity 0.3s ease-out";
      document.body.style.opacity = "0";
      setTimeout(() => {
        navigate("/");
      }, 300);
    };

    const handleSvgMouseEnter = function () {
      this.style.transition = "transform 0.3s ease";
      this.style.transform = "scale(1.02)";
    };
    const handleSvgMouseLeave = function () {
      this.style.transform = "scale(1)";
    };

    if (continueBtn) continueBtn.addEventListener("click", handleContinueClick);
    if (closeBtn) closeBtn.addEventListener("click", handleCloseClick);
    if (headSvg) {
      headSvg.addEventListener("mouseenter", handleSvgMouseEnter);
      headSvg.addEventListener("mouseleave", handleSvgMouseLeave);
    }

    let lastTouchEnd = 0;
    const handleTouchEnd = function (event) {
      const now = new Date().getTime();
      if (now - lastTouchEnd <= 300) event.preventDefault();
      lastTouchEnd = now;
    };
    document.addEventListener("touchend", handleTouchEnd, false);

    const handleVisibilityChange = function () {
      if (document.visibilityState === "visible") {
        const animatedElements = document.querySelectorAll(
          ".welcome-text, .illustration, .continue-btn"
        );
        animatedElements.forEach((element, index) => {
          element.style.animation = "none";
          element.offsetHeight;
          element.style.animation = `fadeInUp 1s ease-out ${index * 0.3}s both`;
        });
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      if (continueBtn)
        continueBtn.removeEventListener("click", handleContinueClick);
      if (closeBtn) closeBtn.removeEventListener("click", handleCloseClick);
      if (headSvg) {
        headSvg.removeEventListener("mouseenter", handleSvgMouseEnter);
        headSvg.removeEventListener("mouseleave", handleSvgMouseLeave);
      }
      document.removeEventListener("touchend", handleTouchEnd);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [navigate]);

  // Apply brightness to gradient colors
  const colorStart = applyBrightness("#f0d5b9ff", gradBrightness);
  const colorMiddle = applyBrightness("#1a1a1a", gradBrightness);
  const colorEnd = applyBrightness("#0d0d0d", gradBrightness);

  // Colors for second gradient
  const colorStart2 = applyBrightness("#030101ff", gradBrightness2);
  const colorMiddle2 = applyBrightness("#1a1a1a", gradBrightness2);
  const colorEnd2 = applyBrightness("#0d0d0d", gradBrightness2);

  return (
    <div
      style={{
        fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
        // FIXED: Simplified the second gradient to a radial gradient
        background: `
          radial-gradient(circle at ${gradX}% ${gradY}%, ${colorStart} 0%, ${colorMiddle} ${gradIntensity}%, ${colorEnd} 100%),
          radial-gradient(circle at ${gradX2}% ${gradY2}%, ${colorStart2} 0%, ${colorMiddle2} ${gradIntensity2}%, ${colorEnd2} 100%)
        `,
        height: "100vh",
        minHeight: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#EFEBDA",
        position: "relative",
        padding: "1rem",
        transition: "background 0.2s ease",
        backgroundBlendMode: "screen",
      }}
    >
      {/* Close Button */}
      <button
        ref={closeBtnRef}
        style={{
          position: "absolute",
          top: "16px",
          right: "16px",
          background: "none",
          border: "none",
          color: "#EFEBDA",
          fontSize: "clamp(20px, 6vw, 26px)",
          cursor: "pointer",
          width: "clamp(32px, 10vw, 40px)",
          height: "clamp(32px, 10vw, 40px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          transition: "background 0.3s ease",
          zIndex: "10",
          fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif"
        }}
        onMouseOver={(e) =>
          (e.target.style.background = "rgba(255, 255, 255, 0.08)")
        }
        onMouseOut={(e) => (e.target.style.background = "none")}
      >
        &times;
      </button>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          gap: "clamp(1rem, 5vw, 2rem)",
          padding: "clamp(1rem, 4vw, 2rem)",
          width: "100%",
          maxWidth: "1200px",
          margin: "0 auto",
          fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif"
        }}
      >
        {/* Welcome text - Centered */}
        <div className="welcome-text" style={{ width: "100%" }}>
          <h1
            style={{
              fontSize: "clamp(1.4rem, 6vw, 2.5rem)",
              fontWeight: "600",
              lineHeight: "1.3",
              textTransform: "lowercase",
              margin: "0 auto 0.5rem auto", // Changed to auto for horizontal centering
              color: "#EFEBDA",
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
              textAlign: "center", // Ensure text is centered
              width: "100%",
            }}
          >
            meet balance <br />
            your personal <br />
            reflection space
          </h1>
        </div>

        {/* Illustration image - Centered */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            width: "200px",
            height: "300px",
            maxWidth: "min(300px, 80vw)",
            margin: "clamp(0.5rem, 3vw, 1rem) auto clamp(1rem, 4vw, 2rem) auto", // Changed to auto for horizontal centering
            position: "relative",
          }}
        >
          <img
            ref={headSvgRef}
            src={faceImage}
            alt="Illustration"
            style={{
              width: "100%",
              height: "auto",
              position: "relative",
              zIndex: "1",
              opacity: "0.9",
              transition: "transform 0.3s ease",
              maxWidth: "100%",
            }}
          />
        </div>

        {/* Continue Button - Centered */}
        <div style={{ display: "flex", justifyContent: "center", width: "100%" }}>
          <button
            ref={continueBtnRef}
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              padding: 0,
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
              display: "flex",
              justifyContent: "center",
              alignItems: "center"
            }}
          >
            <img
              src={continueImage}
              alt="Continue"
              style={{ width: "150px", height: "auto" }}
            />
          </button>
        </div>
      </div>

      {/* Responsive media queries */}
      <style>{`
        @media (max-width: 768px) {
          .welcome-text h1 {
            font-size: clamp(1.3rem, 7vw, 1.8rem) !important;
          }
        }
        @media (max-width: 480px) {
          .welcome-text h1 {
            font-size: clamp(1.2rem, 6vw, 1.5rem) !important;
          }
        }
        @media (max-width: 320px) {
          .welcome-text h1 { font-size: 1.1rem !important; }
        }
        @media (hover: none) {
          button:hover { transform: none !important; }
        }
      `}</style>
    </div>
  );
};

export default WelcomePage;