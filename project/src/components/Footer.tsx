import React from 'react';
import { Heart, Instagram, Facebook, Phone, MapPin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-black via-gray-900 to-black border-t border-orange-500/20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 via-orange-500 to-red-600 rounded-lg flex items-center justify-center">
                <span className="text-black font-bold text-lg">ST</span>
              </div>
              <span className="text-white font-bold text-xl bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 bg-clip-text text-transparent">
                Some Tattoo
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Estudio de tatuajes profesional en Getafe, Madrid. Convertimos tus ideas en arte permanente 
              con la más alta calidad y seguridad.
            </p>
            <div className="flex space-x-3">
              <a
                href="#"
                className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg flex items-center justify-center hover:scale-110 transition-transform duration-300"
              >
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center hover:scale-110 transition-transform duration-300"
              >
                <Facebook className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-lg">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <a href="#inicio" className="text-gray-400 hover:text-orange-400 transition-colors text-sm">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#cuestionario" className="text-gray-400 hover:text-orange-400 transition-colors text-sm">
                  Encuentra tu Tatuaje
                </a>
              </li>
              <li>
                <a href="#galeria" className="text-gray-400 hover:text-orange-400 transition-colors text-sm">
                  Galería
                </a>
              </li>
              <li>
                <a href="#ofertas" className="text-gray-400 hover:text-orange-400 transition-colors text-sm">
                  Ofertas
                </a>
              </li>
              <li>
                <a href="#contacto" className="text-gray-400 hover:text-orange-400 transition-colors text-sm">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-lg">Servicios</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Tatuajes personalizados</li>
              <li>Diseños originales</li>
              <li>Consultas gratuitas</li>
              <li>Retoques incluidos</li>
              <li>Cuidado post-tatuaje</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-lg">Contacto</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-orange-400" />
                <a href="tel:644437845" className="text-gray-400 hover:text-orange-400 transition-colors text-sm">
                  644 437 845
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-orange-400" />
                <span className="text-gray-400 text-sm">
                  Calle Andalucía, 11<br />
                  Getafe, Madrid
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-orange-400" />
                <a href="mailto:info@sometattoo.com" className="text-gray-400 hover:text-orange-400 transition-colors text-sm">
                  info@sometattoo.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-orange-500/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © 2024 Some Tattoo. Todos los derechos reservados.
            </div>
            <div className="flex items-center space-x-1 text-gray-400 text-sm">
              <span>Hecho con</span>
              <Heart className="w-4 h-4 text-red-500" />
              <span>en Getafe, Madrid</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;