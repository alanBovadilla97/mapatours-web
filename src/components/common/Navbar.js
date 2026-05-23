'use client';
import { useState } from "react";
import Link from "next/link";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md fixed w-full z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="text-gray-900 font-semibold">Mapatours</Link>
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-700 hover:text-blue-600">Inicio</Link>
            <Link href="/zona-de-servicio" className="text-gray-700 hover:text-blue-600">Zona de servicio</Link>
            <Link href="#" className="text-gray-700 hover:text-blue-600">Catalogo</Link>
            <Link href="#" className="text-gray-700 hover:text-blue-600">Contacto</Link>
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
          <Link href="/" className="block text-gray-700 hover:text-blue-600" onClick={() => setIsOpen(false)}>Inicio</Link>
          <Link href="/zona-de-servicio" className="block text-gray-700 hover:text-blue-600" onClick={() => setIsOpen(false)}>Zona de servicio</Link>
          <Link href="#" className="block text-gray-700 hover:text-blue-600" onClick={() => setIsOpen(false)}>Catalogo</Link>
          <Link href="#" className="block text-gray-700 hover:text-blue-600" onClick={() => setIsOpen(false)}>Contacto</Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
