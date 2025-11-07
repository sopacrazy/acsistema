// src/components/Footer.js
import React from "react";
import { FaLinkedin, FaInstagram, FaFacebookF } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-b border-gray-700 pb-8">
          {/* Coluna 1: Logo e Descrição */}
          <div>
            <h3 className="text-3xl font-bold text-ac-primary mb-4">
              AC <span className="text-white">Sistema</span>
            </h3>
            <p className="text-sm text-gray-400">
              O ERP de gestão completo que impulsiona o seu negócio. Inovação e
              simplicidade ao seu serviço.
            </p>
          </div>

          {/* Coluna 2: Links Rápidos */}
          <div>
            <h4 className="text-lg font-semibold mb-4 border-b-2 border-ac-primary inline-block">
              Navegação
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#inicio"
                  className="text-gray-300 hover:text-ac-primary transition duration-300"
                >
                  Início
                </a>
              </li>
              <li>
                <a
                  href="#funcionalidades"
                  className="text-gray-300 hover:text-ac-primary transition duration-300"
                >
                  Funcionalidades
                </a>
              </li>
              <li>
                <a
                  href="#clientes"
                  className="text-gray-300 hover:text-ac-primary transition duration-300"
                >
                  Clientes
                </a>
              </li>
              <li>
                <a
                  href="#contato"
                  className="text-gray-300 hover:text-ac-primary transition duration-300"
                >
                  Demo Gratuita
                </a>
              </li>
            </ul>
          </div>

          {/* Coluna 3: Contato */}
          <div>
            <h4 className="text-lg font-semibold mb-4 border-b-2 border-ac-primary inline-block">
              Fale Conosco
            </h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <span className="font-semibold text-white">Email:</span>{" "}
                contato@ac-sistema.com.br
              </li>
              <li>
                <span className="font-semibold text-white">Telefone:</span> (XX)
                99999-9999
              </li>
              <li>
                <span className="font-semibold text-white">Endereço:</span> Rua
                da Inovação, 123 - Cidade/UF
              </li>
            </ul>
          </div>

          {/* Coluna 4: Legal e Social */}
          <div>
            <h4 className="text-lg font-semibold mb-4 border-b-2 border-ac-primary inline-block">
              Legal
            </h4>
            <ul className="space-y-2 text-sm mb-6">
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-ac-primary transition duration-300"
                >
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-ac-primary transition duration-300"
                >
                  Termos de Uso
                </a>
              </li>
            </ul>

            <div className="flex space-x-4">
              <a
                href="#"
                aria-label="LinkedIn"
                className="text-gray-400 hover:text-ac-primary transition duration-300"
              >
                <FaLinkedin size={24} />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="text-gray-400 hover:text-ac-primary transition duration-300"
              >
                <FaInstagram size={24} />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="text-gray-400 hover:text-ac-primary transition duration-300"
              >
                <FaFacebookF size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* Direitos Autorais */}
        <div className="mt-8 pt-4 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} AC Sistema. Todos os direitos
          reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
