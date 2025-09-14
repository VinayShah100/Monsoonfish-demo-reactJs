import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import BalanceTyping from "./BalancePage";
import WelcomePage from "./page/WelcomePage";
import ShapeBalance from "./page/ShapeBalance";
import MaslowHierarchy from "./page/MaslowHierarchy";
import CantrilLadder from "./page/CantrilLadder";
import NameInput from "./page/NameInput";
import AgeSelection from "./page/AgeSelection";
import FeelYourself from "./page/FeelYourself";
import MoreInLife from "./page/MoreInLife";
import Q5 from "./page/Q5";
import Q6 from "./page/Q6";
import Q7 from "./page/Q7";
import Q8 from "./page/Q8";
import Q9 from "./page/Q9";
import Q10 from "./page/Q10";
import LoadingAnimation from "./page/LoadingAnimation";
import ResultsCard from "./page/ResultsCard";

const App = () => {
  return (
    <div className="h-screen w-screen">
      {/* ✅ Added basename so it works under /Monsoonfish-demo-reactJs on GitHub Pages */}
      <BrowserRouter basename="/Monsoonfish-demo-reactJs">
        <Routes>
          <Route path="/" element={<BalanceTyping />} />
          <Route path="/welcome" element={<WelcomePage />} />
          <Route path="/shape-balance" element={<ShapeBalance />} />
          <Route path="/maslow-hierarchy" element={<MaslowHierarchy />} />
          <Route path="/cantril-ladder" element={<CantrilLadder />} />
          <Route path="/name-input" element={<NameInput />} />
          <Route path="/age-selection" element={<AgeSelection />} />
          <Route path="/feel-yourself" element={<FeelYourself />} />
          <Route path="/more-in-life" element={<MoreInLife />} />
          <Route path="/q5" element={<Q5 />} />
          <Route path="/q6" element={<Q6 />} />
          <Route path="/q7" element={<Q7 />} />
          <Route path="/q8" element={<Q8 />} />
          <Route path="/q9" element={<Q9 />} />
          <Route path="/q10" element={<Q10 />} />
          <Route path="/loading" element={<LoadingAnimation />} />
          <Route path="/results" element={<ResultsCard />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
