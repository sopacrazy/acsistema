// src/components/Button.jsx (REMOVIDA A CLASSE 'text-white')
import React from "react";

const Button = ({ children, className = "", onClick, type = "button" }) => {
  return (
    <button
      onClick={onClick}
      type={type}
      // REMOVIDA 'text-white' para evitar conflito. O texto agora deve ser forçado via 'className'.
      className={`
        bg-ac-primary font-bold py-4 px-10 rounded-xl text-lg
        shadow-xl transform hover:scale-105 hover:bg-opacity-90 transition duration-300
        ${className} 
      `.trim()}
    >
      {children}
    </button>
  );
};

export default Button;
