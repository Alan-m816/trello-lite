import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import PostDetailsPage from "./pages/PostDetailsPage";
import About from "./components/About";
import Home from "./components/Home";
import Time from "./components/Time"
import Stopwatch from "./components/Stopwatch";



const App = () => {


  return (
    <div>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/posts" element={<PostDetailsPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/time" element={<Time/>} />
        <Route path="/stop" element={<Stopwatch/>} />
      </Routes>
    </div>
  );
};
 export default App;




