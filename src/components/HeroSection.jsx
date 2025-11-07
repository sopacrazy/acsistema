// src/components/HeroSection.js
import React from "react";
import FormularioDemo from "./FormularioDemo";

const HeroSection = ({ id }) => {
  return (
    <section id={id} className="bg-ac-bg pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
        {/* Coluna 1: Título e Proposta de Valor */}
        <div className="text-center md:text-left">
          <h1 className="text-5xl lg:text-6xl font-extrabold text-ac-text leading-tight mb-4">
            O ERP que <span className="text-ac-primary">Simplifica</span> Seu
            Negócio.
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Gestão completa de **Vendas, Estoque e Financeiro** em uma única
            plataforma, fácil de usar e 100% online.
          </p>

          <a
            href="#contato"
            className="text-lg text-ac-primary font-semibold hover:underline"
          >
            Prefere ligar? Fale com um especialista.
          </a>

          <p className="mt-4 text-sm text-gray-500">
            *Sem cartão de crédito. Teste por 7 dias.
          </p>
        </div>

        {/* Coluna 2: FORMULÁRIO (CTA principal) */}
        <div>
          <FormularioDemo />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
