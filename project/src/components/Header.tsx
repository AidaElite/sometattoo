import React, { useState } from 'react';
import { Menu, X, Phone, MapPin } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-md border-b border-orange-500/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 via-orange-500 to-red-600 rounded-lg flex items-center justify-center">
              <span className="text-black font-bold text-lg">ST</span>
            </div>
            <span className="text-white font-bold text-xl bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 bg-clip-text text-transparent">
              Some Tattoo
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#inicio" className="text-white hover:text-orange-400 transition-colors">Inicio</a>
            <a href="#cuestionario" className="text-white hover:text-orange-400 transition-colors">Encuentra tu Tatuaje</a>
            <a href="#galeria" className="text-white hover:text-orange-400 transition-colors">Galería</a>
            <a href="#ofertas" className="text-white hover:text-orange-400 transition-colors">Ofertas</a>
            <a href="#contacto" className="text-white hover:text-orange-400 transition-colors">Contacto</a>
          </nav>

          {/* Contact Info */}
          <div className="hidden lg:flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-1 text-orange-400">
              <Phone size={16} />
              <span>644 437 845</span>
            </div>
            <div className="flex items-center space-x-1 text-orange-400">
              <MapPin size={16} />
              <span>Getafe, Madrid</span>
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/95 border-t border-orange-500/20">
            <nav className="flex flex-col space-y-4 p-4">
              <a href="#inicio" className="text-white hover:text-orange-400 transition-colors">Inicio</a>
              <a href="#cuestionario" className="text-white hover:text-orange-400 transition-colors">Encuentra tu Tatuaje</a>
              <a href="#galeria" className="text-white hover:text-orange-400 transition-colors">Galería</a>
              <a href="#ofertas" className="text-white hover:text-orange-400 transition-colors">Ofertas</a>
              <a href="#contacto" className="text-white hover:text-orange-400 transition-colors">Contacto</a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;