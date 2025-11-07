// src/components/CtaClosing.jsx
import React from "react";
import Button from "./Button";

const CtaClosing = ({ id }) => {
  return (
    // Fundo Laranja Intenso
    <section id={id} className="bg-ac-primary py-16 md:py-24 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Título de Fechamento */}
        <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
          Chegou a Hora de{" "}
          <span className="underline decoration-white">
            Transformar Sua Gestão
          </span>
          .
        </h2>

        {/* Texto de Reforço */}
        <p className="text-xl opacity-90 mb-10">
          Pare de perder tempo com planilhas e foque no crescimento. Comece seu
          teste gratuito hoje mesmo!
        </p>

        {/* Botão de CTA Secundário: Fundo branco e texto LARANJA (ac-primary) */}
        <Button // Fundo Branco e Texto Laranja - AGORA VAI PREVALECER
          className="bg-white text-ac-primary hover:bg-gray-100 transition duration-300"
        >
                    🚀 Iniciar Teste Gratuito de 7 Dias!        {" "}
        </Button>

        {/* Garantia/Diferencial */}
        <p className="mt-8 text-sm opacity-80">
          Suporte Especializado e Sem Compromisso.
        </p>
      </div>
    </section>
  );
};

export default CtaClosing;
