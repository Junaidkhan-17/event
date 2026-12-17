import React from "react";

import Hero from "../components/Home/Hero";
import About from "../components/About/About";
import Services from "../components/Services/Services";
import Gallery from "../components/Gallery/Gallery";
import Testimonials from "../components/Testimonials/Testimonials";
import WhyChooseUs from "../components/WhyChooseUs/WhyChooseUs";

import "./Home.css";

const Home = () => {
  return (
    <main className="aesthetic-home-page">
      <section id="home">
        <Hero />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="services">
        <Services />
      </section>

      <section id="gallery">
        <Gallery />
      </section>

      <section id="testimonials">
        <Testimonials />
      </section>

      <section id="why-choose-us">
        <WhyChooseUs />
      </section>
    </main>
  );
};

export default Home;