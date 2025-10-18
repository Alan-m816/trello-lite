import React, { useState } from "react";
import Time from "./Time";
import Stopwatch from "./Stopwatch";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "./about.css";

const About = () => {
  const [showStopwatch, setShowStopwatch] = useState(false);

  const toggleStopwatch = () => {
    setShowStopwatch(!showStopwatch);
  };

  return (
    <>
      <Navbar />
      <div className="about-container">
        <Time />

        <button className="toggle-btn" onClick={toggleStopwatch}>
          {showStopwatch ? "Hide Stopwatch" : "Show Stopwatch"}
        </button>

        {showStopwatch && (
          <div className="stopwatch-section">
            <Stopwatch />
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default About;
