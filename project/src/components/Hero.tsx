import React from 'react';
import { Calendar, MessageCircle, Star } from 'lucide-react';

const Hero = () => {
  return (
    <section id="inicio" className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-br from-orange-500 to-red-600 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-gradient-to-br from-red-500 to-yellow-400 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 pt-20 relative z-10">
        <div className="flex flex-col lg:flex-row items-center min-h-screen">
          {/* Content */}
          <div className="lg:w-1/2 text-center lg:text-left mb-12 lg:mb-0">
            <h1 className="text-5xl lg:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 bg-clip-text text-transparent">
                Arte en tu Piel
              </span>
            </h1>
            <p className="text-xl lg:text-2xl text-gray-300 mb-8 leading-relaxed">
              Estudio de tatuajes profesional en <span className="text-orange-400 font-semibold">Getafe, Madrid</span>. 
              Diseños únicos, técnicas avanzadas y la mejor experiencia para tu próximo tatuaje.
            </p>
            
            {/* Stats */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-8 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-400">500+</div>
                <div className="text-gray-400">Tatuajes realizados</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-400">5★</div>
                <div className="text-gray-400">Valoración media</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-400">3+</div>
                <div className="text-gray-400">Años de experiencia</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="https://wa.me/34644437845"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 text-black px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl hover:shadow-orange-500/25 transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <MessageCircle size={24} />
                <span>Reserva tu Cita</span>
              </a>
              <a
                href="#cuestionario"
                className="border-2 border-orange-500 text-orange-400 px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-500 hover:text-black transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <Star size={24} />
                <span>Encuentra tu Tatuaje</span>
              </a>
            </div>
          </div>

          {/* Visual Element */}
          <div className="lg:w-1/2 flex justify-center">
            <div className="relative">
              <div className="w-80 h-80 lg:w-96 lg:h-96 bg-gradient-to-br from-yellow-400 via-orange-500 to-red-600 rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 bg-gradient-to-br from-yellow-400 via-orange-500 to-red-600 rounded-2xl flex items-center justify-center mb-4 mx-auto transform rotate-12 hover:rotate-0 transition-transform duration-500">
                    <span className="text-black font-bold text-4xl">ST</span>
                  </div>
                  <p className="text-gray-300 text-lg font-medium">Some Tattoo Studio</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-orange-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-orange-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;