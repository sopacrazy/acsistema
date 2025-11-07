// src/components/FormularioDemo.js
import React, { useState } from "react";
import Button from "./Button";

const FormularioDemo = () => {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    telefone: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Lógica de envio: Aqui você fará a integração com seu Node JS / SQL Server
    console.log("Dados do Formulário:", formData);
    alert("Demonstração Solicitada! Entraremos em contato em breve.");
    // Limpa o formulário
    setFormData({ nome: "", email: "", telefone: "" });
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-2xl border-t-4 border-ac-primary">
      <h3 className="text-2xl font-bold text-ac-text mb-6 text-center">
        Garanta Sua Demonstração Gratuita
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Campo Nome */}
        <div>
          <label
            htmlFor="nome"
            className="block text-sm font-medium text-gray-700"
          >
            Nome Completo
          </label>
          <input
            type="text"
            name="nome"
            id="nome"
            value={formData.nome}
            onChange={handleChange}
            required
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:border-ac-primary focus:ring-ac-primary transition duration-200"
          />
        </div>

        {/* Campo Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700"
          >
            Email Profissional
          </label>
          <input
            type="email"
            name="email"
            id="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:border-ac-primary focus:ring-ac-primary transition duration-200"
          />
        </div>

        {/* Campo Telefone */}
        <div>
          <label
            htmlFor="telefone"
            className="block text-sm font-medium text-gray-700"
          >
            Telefone (WhatsApp)
          </label>
          <input
            type="tel"
            name="telefone"
            id="telefone"
            value={formData.telefone}
            onChange={handleChange}
            required
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:border-ac-primary focus:ring-ac-primary transition duration-200"
          />
        </div>

        {/* Botão de Envio */}
        <div className="pt-4">
          <Button className="w-full text-white">Agendar Agora</Button>
        </div>
      </form>
    </div>
  );
};

export default FormularioDemo;
