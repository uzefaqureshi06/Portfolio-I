import React from "react";
import Info from "../../components/sections/Info";
import Hero from "../../components/sections/Hero";
import "./Home.css";
const Home = () => {
  return (
    <section className="sections">
      <Hero />
      <Info />
    </section>
  );
};

export default Home;
