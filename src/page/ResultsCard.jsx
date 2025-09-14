import React, { useState, useEffect } from "react";
import html2canvas from "html2canvas";

const ResultsCard = () => {
  const [userName, setUserName] = useState("Guest");
  const [answers, setAnswers] = useState([]);
  const [overallScore, setOverallScore] = useState(0);

  useEffect(() => {
    // Load user name
    const storedName = localStorage.getItem("user_name");
    if (storedName) setUserName(storedName);

    // Load answers from previous pages (q1-q10)
    const loadedAnswers = [];
    for (let i = 1; i <= 10; i++) {
      const val = parseInt(localStorage.getItem(`q${i}`)) || Math.floor(Math.random() * 100) + 1;
      loadedAnswers.push(val);
    }
    setAnswers(loadedAnswers);

    // Calculate overall average
    const overallVal = Math.round(loadedAnswers.reduce((a, b) => a + b, 0) / loadedAnswers.length);
    setOverallScore(overallVal);
  }, []);

  const handleDownload = () => {
    html2canvas(document.getElementById("dashboardCard")).then((canvas) => {
      const link = document.createElement("a");
      link.download = "dashboard.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    });
  };

  const handleShare = async () => {
    if (navigator.share) {
      html2canvas(document.getElementById("dashboardCard")).then((canvas) => {
        canvas.toBlob((blob) => {
          const file = new File([blob], "dashboard.png", { type: "image/png" });
          navigator.share({ files: [file], title: "My Dashboard", text: "Check out my results!" })
            .catch((err) => console.log("Share canceled", err));
        });
      });
    } else {
      alert("Sharing not supported on this browser. You can download the dashboard instead.");
    }
  };

  const statusLabels = ["Health", "Happiness", "Sad", "Energy"];
  const statusIcons = ["❤️", "😊", "😔", "🔥"];

  return (
    <div className="flex justify-center items-start min-h-screen bg-[#111] pt-5 font-['Inter']">
      <div id="dashboardCard" className="card bg-black text-[#F7F5EB] w-96 p-5 flex flex-col">
        {/* Header */}
        <div className="card-header flex justify-between items-center mb-5">
          <div className="icon-btn inline-flex items-center justify-center cursor-pointer p-1 transition-opacity duration-200 hover:opacity-70">
            <svg width="22" height="22" fill="none" stroke="#F7F5EB" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="7" r="4"></circle>
              <path d="M4 20c0-4 3-7 7-7s7 3 7 7"></path>
            </svg>
          </div>
          <div className="card-header-right flex gap-3.5">
            {/* Download Button */}
            <div className="icon-btn inline-flex items-center justify-center cursor-pointer p-1 transition-opacity duration-200 hover:opacity-70" onClick={handleDownload}>
              <svg width="22" height="22" fill="none" stroke="#F7F5EB" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v12"></path>
                <path d="M8 11l4 4 4-4"></path>
                <path d="M4 19h16"></path>
              </svg>
            </div>
            {/* Share Button */}
            <div className="icon-btn inline-flex items-center justify-center cursor-pointer p-1 transition-opacity duration-200 hover:opacity-70" onClick={handleShare}>
              <svg width="22" height="22" fill="none" stroke="#F7F5EB" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="18" cy="5" r="3"></circle>
                <circle cx="6" cy="12" r="3"></circle>
                <circle cx="18" cy="19" r="3"></circle>
                <path d="M8.59 13.51l6.83 3.98"></path>
                <path d="M15.41 6.51l-6.82 3.98"></path>
              </svg>
            </div>
          </div>
        </div>

        {/* Greeting Section */}
        <div className="greeting text-2xl font-semibold mb-1">Hello {userName},</div>
        <div className="subtitle text-base opacity-80 mb-5">Here are your results</div>

        {/* Bars Section */}
        <div className="bars flex justify-between mb-5">
          {answers.map((value, index) => (
            <div key={index} className="bar-container flex flex-col items-center">
              <div className="bar w-5 h-32 bg-[#222] flex flex-col justify-end rounded-sm overflow-hidden mb-1.5">
                <div 
                  className="bar-fill bg-[#F7F5EB] w-full transition-all duration-500 ease-in-out"
                  style={{ height: `${value}%` }}
                ></div>
              </div>
              <div className="bar-label text-xs text-[#F7F5EB] mt-1">{value}</div>
            </div>
          ))}
        </div>

        {/* Overall Score */}
        <div className="overall text-base mb-3.5 leading-relaxed">
          Over <br /> all life balance <span className="text-3xl font-bold text-[#AEE6FF]">{overallScore}%</span>
        </div>

        {/* Status Grid */}
        <div className="status-grid grid grid-cols-2 gap-2.5 mt-2.5">
          {statusLabels.map((label, index) => (
            <div key={index} className="status-card bg-[#F7F5EB] text-black text-center p-4 rounded-xl shadow-lg transition-transform duration-200 ease-in-out hover:transform hover:-translate-y-0.5 flex flex-col items-center justify-center">
              <div className="status-icon mb-1.5">{statusIcons[index]}</div>
              <div className="status-value text-2xl font-bold mb-1">
                {answers.length > 0 ? answers[answers.length - 4 + index] : 0}
              </div>
              <div className="status-label text-sm font-medium opacity-80">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResultsCard;