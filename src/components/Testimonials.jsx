// src/components/Testimonials.js
import React from "react";
import { FaQuoteRight } from "react-icons/fa";

// Dados de Exemplo para os Depoimentos
const testimonialsData = [
  {
    quote:
      "Reduzimos os erros de inventário em 35% no primeiro mês. A integração do estoque com as vendas é fantástica!",
    name: "Maria C. (Diretora Financeira)",
    company: "Logística Alpha",
  },
  {
    quote:
      "A emissão de boletos e a conciliação bancária ficaram automáticas. Ganhamos mais de 8 horas de trabalho por semana só no financeiro.",
    name: "João P. (Gerente de Vendas)",
    company: "Tech Solutions",
  },
  {
    quote:
      "O suporte é o diferencial. Estavam prontos para nos ajudar na configuração. O sistema é intuitivo e resolveu a bagunça do nosso PDV.",
    name: "Ana S. (Proprietária)",
    company: "Comércio Beta",
  },
];

// Componente do Cartão de Depoimento
const TestimonialCard = ({ quote, name, company }) => (
  <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg border-t-4 border-ac-primary">
    <FaQuoteRight className="text-ac-primary mb-4 opacity-70" size={30} />
    <p className="text-lg italic text-gray-700 mb-6">"{quote}"</p>

    <div className="border-t pt-4">
      <p className="font-semibold text-ac-text">{name}</p>
      <p className="text-sm text-gray-500">{company}</p>
    </div>
  </div>
);

const Testimonials = ({ id }) => {
  return (
    <section id={id} className="pt-20 pb-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 bg-ac-primary p-8 rounded-lg shadow-xl">
          <h2 className="text-4xl font-extrabold text-white">
            Mais de{" "}
            <span className="underline decoration-white">
              500 Empresas Confiam
            </span>{" "}
            no AC Sistema
          </h2>
          <p className="mt-2 text-lg text-white opacity-90">
            Veja o que nossos clientes dizem sobre simplificar a gestão.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonialsData.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              quote={testimonial.quote}
              name={testimonial.name}
              company={testimonial.company}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
