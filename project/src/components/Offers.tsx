import React from 'react';
import { Zap, Gift, Calendar, Star } from 'lucide-react';

const Offers = () => {
  const offers = [
    {
      id: 1,
      title: "Black Ink Friday",
      description: "30% de descuento en tatuajes blackwork durante todo noviembre",
      discount: "30% OFF",
      validUntil: "30 Nov 2024",
      icon: <Zap className="w-8 h-8" />,
      color: "from-gray-600 to-black"
    },
    {
      id: 2,
      title: "Tattoo + Sesión de Fotos",
      description: "Tatuaje + sesión fotográfica profesional para inmortalizar tu nuevo arte",
      discount: "Pack Especial",
      validUntil: "31 Dic 2024",
      icon: <Gift className="w-8 h-8" />,
      color: "from-purple-500 to-pink-600"
    },
    {
      id: 3,
      title: "Primer Tatuaje",
      description: "Descuento especial para tu primera experiencia en Some Tattoo",
      discount: "20% OFF",
      validUntil: "Permanente",
      icon: <Star className="w-8 h-8" />,
      color: "from-yellow-400 to-orange-500"
    }
  ];

  return (
    <section id="ofertas" className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 bg-clip-text text-transparent">
              Ofertas Especiales
            </span>
          </h2>
          <p className="text-xl text-gray-300">No te pierdas nuestras promociones exclusivas</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-yellow-400/10 via-orange-500/10 to-red-600/10 backdrop-blur-sm border border-orange-500/20 p-8 transform hover:scale-105 transition-all duration-300 group"
            >
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full transform translate-x-16 -translate-y-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-br from-orange-500 to-red-600 rounded-full transform -translate-x-12 translate-y-12"></div>
              </div>

              <div className="relative z-10">
                {/* Icon */}
                <div className={`w-16 h-16 bg-gradient-to-br ${offer.color} rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {offer.icon}
                </div>

                {/* Discount Badge */}
                <div className="inline-block bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 text-black px-4 py-2 rounded-full text-sm font-bold mb-4">
                  {offer.discount}
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-orange-400 transition-colors">
                  {offer.title}
                </h3>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {offer.description}
                </p>

                {/* Validity */}
                <div className="flex items-center space-x-2 text-orange-400 mb-6">
                  <Calendar size={16} />
                  <span className="text-sm">Válido hasta: {offer.validUntil}</span>
                </div>

                {/* CTA */}
                <a
                  href="https://wa.me/34644437845"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-black/50 hover:bg-gradient-to-r hover:from-yellow-400/20 hover:via-orange-500/20 hover:to-red-600/20 border border-orange-500/30 hover:border-orange-500 text-center text-orange-400 hover:text-white py-3 rounded-xl font-semibold transition-all duration-300"
                >
                  Aprovechar Oferta
                </a>
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-4 right-4 w-2 h-2 bg-orange-400 rounded-full animate-pulse"></div>
              <div className="absolute bottom-4 left-4 w-1 h-1 bg-yellow-400 rounded-full animate-pulse delay-1000"></div>
            </div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-yellow-400/10 via-orange-500/10 to-red-600/10 backdrop-blur-sm border border-orange-500/20 rounded-3xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">¿No quieres perderte ninguna oferta?</h3>
            <p className="text-gray-300 mb-6">Síguenos en nuestras redes sociales para estar al día de todas las promociones</p>
            <div className="flex justify-center space-x-4">
              <a
                href="#"
                className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
              >
                Instagram
              </a>
              <a
                href="#"
                className="bg-gradient-to-r from-blue-500 to-blue-700 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Offers;