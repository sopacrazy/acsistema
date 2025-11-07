// src/components/Header.js
import React from "react";

const Header = () => {
  return (
    <header className="bg-ac-bg shadow-md sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        {/* Logotipo AC Sistema */}
        <h1 className="text-2xl font-bold text-ac-primary">
          AC <span className="text-ac-text">Sistema</span>
        </h1>

        {/* Menu de Navegação */}
        <nav className="hidden md:flex space-x-8 text-ac-text">
          <a
            href="#funcionalidades"
            className="hover:text-ac-primary transition duration-300"
          >
            Funcionalidades
          </a>
          <a
            href="#clientes"
            className="hover:text-ac-primary transition duration-300"
          >
            Clientes
          </a>
          <a
            href="#contato"
            className="hover:text-ac-primary transition duration-300"
          >
            Contato
          </a>
        </nav>

        {/* CTA Rápido */}
        <a
          href="#contato"
          className="bg-ac-primary text-white py-2 px-4 rounded-lg font-semibold hover:bg-opacity-90 transition duration-300 shadow-lg"
        >
          Demo Gratuita
        </a>
      </div>
    </header>
  );
};

export default Header;
