
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";

import Home from "./Pages/Home";
import Gallery from "./Pages/Gallery";

// Import these when their page files exist.
// import About from "./Pages/About";
// import Services from "./Pages/Services";
// import Testimonials from "./Pages/Testimonials";
// import Contact from "./Pages/Contact";

import "./App.css";

const App = () => {
  return (
    <BrowserRouter>
      <div className="aesthetic-event-app">

        {/* Navbar must be inside BrowserRouter */}
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/gallery" element={<Gallery />} />

          {/* Add these routes when pages are ready */}
          {/* <Route path="/about" element={<About />} /> */}
          {/* <Route path="/services" element={<Services />} /> */}
          {/* <Route path="/testimonials" element={<Testimonials />} /> */}
          {/* <Route path="/contact" element={<Contact />} /> */}

        </Routes>

        {/* Footer must also be inside BrowserRouter */}
        <Footer />

      </div>
    </BrowserRouter>
  );
};

export default App;
