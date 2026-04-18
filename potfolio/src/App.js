import React from "react";
import "./App.css";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import Navbar from "./navbar/Navbar";
import Latest from "./components/latest/Latest";
import Hero from "./components/sections/Hero";
import Home from "./pages/home/Home";
import About from "./pages/about/About";
import Services from "./pages/services/Services";
const App = () => {
  return (
    <>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<About />}></Route>
          <Route path="/about" element={<Home />}></Route>
          <Route path="/services" element={<Services />}></Route>
          <Route path="/project" element={<Latest />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
