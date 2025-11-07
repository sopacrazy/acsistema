// src/App.jsx

import React from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import FeaturesSection from "./components/FeaturesSection";
import Testimonials from "./components/Testimonials";
import CtaClosing from "./components/CtaClosing";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="landing-page-ac-sistema min-h-screen">
      <Header />

      <main>
        {/* Seções com as IDs para navegação */}
        <HeroSection id="inicio" />
        <FeaturesSection id="funcionalidades" />
        <Testimonials id="clientes" />
        <CtaClosing id="contato" />
      </main>

      <Footer />
    </div>
  );
}

export default App;
