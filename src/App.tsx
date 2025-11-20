import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import IconRing from "./components/IconRing";
import TestimonialMarquee from "./components/TestimonialCarousel";

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans relative">
      <img
        src="/bg-img.png"
        alt="Background Pattern"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="min-h-screen w-screen overflow-x-hidden relative top-3  ">
        <Navbar />
        <main>
          <Hero />
          <IconRing />
          <TestimonialMarquee />
        </main>
      </div>
    </div>
  );
};

export default App;
