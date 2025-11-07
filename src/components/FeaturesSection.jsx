// src/components/FeaturesSection.js
import React from "react";
import {
  FaShoppingCart,
  FaWarehouse,
  FaWallet,
  FaChartLine,
} from "react-icons/fa";

// Dados das funcionalidades
const featuresData = [
  {
    icon: FaShoppingCart,
    title: "Módulo de Vendas",
    description:
      "CRM e PDV Inteligente: Registre vendas rapidamente, acompanhe o funil de negócios e emita NF-e em segundos.",
  },
  {
    icon: FaWarehouse,
    title: "Controle de Estoque",
    description:
      "Estoque na Palma da Mão: Baixa automática de produtos, gestão multi-local e inventário simplificado e rastreável.",
  },
  {
    icon: FaWallet,
    title: "Gestão Financeira",
    description:
      "Contas a Pagar/Receber e Fluxo de Caixa: Monitore o caixa, gere boletos e faça a conciliação bancária de forma segura.",
  },
  {
    icon: FaChartLine,
    title: "Relatórios e BI",
    description:
      "Visão 360º: Dashboards intuitivos com métricas essenciais para o crescimento. Tome decisões rápidas e baseadas em dados.",
  },
];

// Componente Cartão de Funcionalidade
const FeatureCard = ({ icon: Icon, title, description }) => (
  <div className="bg-white p-6 rounded-xl shadow-lg transform hover:scale-[1.02] transition duration-300 border-t-4 border-ac-primary">
    <Icon className="text-ac-primary mb-4" size={40} />
    <h3 className="text-xl font-bold text-ac-text mb-3">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

const FeaturesSection = ({ id }) => {
  return (
    <section id={id} className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-ac-text">
            Pilares da Gestão{" "}
            <span className="text-ac-primary">AC Sistema</span>
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Tudo o que você precisa para gerenciar sua empresa de ponta a ponta.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuresData.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
