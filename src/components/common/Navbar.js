'use client';
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md fixed w-full z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          Mapatours
          <div className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-700 hover:text-blue-600">Inicio</a>
            <a href="#" className="text-gray-700 hover:text-blue-600">Catalogo</a>
            <a href="#" className="text-gray-700 hover:text-blue-600">Contacto</a>
          </div>
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-800 focus:outline-none"
            >
              ☰
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden px-4 pb-4 space-y-2 bg-white shadow">
          <a href="#" className="block text-gray-700 hover:text-blue-600">Inicio</a>
          <a href="#" className="block text-gray-700 hover:text-blue-600">Catalogo</a>
          <a href="#" className="block text-gray-700 hover:text-blue-600">Contacto</a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
