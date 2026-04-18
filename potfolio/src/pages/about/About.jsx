import React from "react";
import Home from "../home/Home";
import Hero from "../../components/section/Hero";
import Info from "../../components/section/Info";
import "./About.css";
const About = () => {
  return (
    <>
      <section className="section">
        <Hero />
        <Info />
      </section>
    </>
  );
};

export default About;
