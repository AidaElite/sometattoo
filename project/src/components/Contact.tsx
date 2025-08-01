import React from 'react';
import { Phone, MapPin, Clock, MessageCircle, Instagram, Facebook, Mail } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contacto" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 bg-clip-text text-transparent">
              Contacto
            </span>
          </h2>
          <p className="text-xl text-gray-300">Estamos aquí para hacer realidad tu próximo tatuaje</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-yellow-400/10 via-orange-500/10 to-red-600/10 backdrop-blur-sm border border-orange-500/20 rounded-3xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Información de Contacto</h3>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 via-orange-500 to-red-600 rounded-xl flex items-center justify-center">
                    <Phone className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <p className="text-orange-400 font-semibold">Teléfono</p>
                    <a href="tel:644437845" className="text-white hover:text-orange-400 transition-colors">
                      644 437 845
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 via-orange-500 to-red-600 rounded-xl flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <p className="text-orange-400 font-semibold">Dirección</p>
                    <p className="text-white">Calle Andalucía, 11</p>
                    <p className="text-white">Getafe, Madrid</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 via-orange-500 to-red-600 rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <p className="text-orange-400 font-semibold">Horarios</p>
                    <p className="text-white">Lun - Vie: 10:00 - 20:00</p>
                    <p className="text-white">Sáb: 10:00 - 18:00</p>
                    <p className="text-white">Dom: Cerrado</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 via-orange-500 to-red-600 rounded-xl flex items-center justify-center">
                    <Mail className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <p className="text-orange-400 font-semibold">Email</p>
                    <a href="mailto:info@sometattoo.com" className="text-white hover:text-orange-400 transition-colors">
                      info@sometattoo.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="mt-8 pt-8 border-t border-orange-500/20">
                <h4 className="text-lg font-semibold text-white mb-4">Síguenos</h4>
                <div className="flex space-x-4">
                  <a
                    href="#"
                    className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center hover:scale-110 transition-transform duration-300"
                  >
                    <Instagram className="w-6 h-6 text-white" />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center hover:scale-110 transition-transform duration-300"
                  >
                    <Facebook className="w-6 h-6 text-white" />
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-4">
              <a
                href="https://wa.me/34644437845"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-3 bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-green-500/25 transform hover:scale-105 transition-all duration-300"
              >
                <MessageCircle size={24} />
                <span>WhatsApp Directo</span>
              </a>
              
              <a
                href="tel:644437845"
                className="flex items-center justify-center space-x-3 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 text-black px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-orange-500/25 transform hover:scale-105 transition-all duration-300"
              >
                <Phone size={24} />
                <span>Llamar Ahora</span>
              </a>
            </div>
          </div>

          {/* Map */}
          <div className="bg-gradient-to-br from-yellow-400/10 via-orange-500/10 to-red-600/10 backdrop-blur-sm border border-orange-500/20 rounded-3xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6">Encuéntranos</h3>
            
            {/* Google Maps Embed */}
            <div className="relative h-96 rounded-2xl overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3044.5234567890123!2d-3.7325!3d40.3058!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDE4JzIxLjAiTiAzwrA0Myc1Ny4wIlc!5e0!3m2!1ses!2ses!4v1234567890123!5m2!1ses!2ses"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Some Tattoo - Getafe, Madrid"
              ></iframe>
              
              {/* Overlay with address */}
              <div className="absolute bottom-4 left-4 right-4 bg-black/80 backdrop-blur-sm rounded-xl p-4">
                <p className="text-white font-semibold">Some Tattoo Studio</p>
                <p className="text-orange-400 text-sm">Calle Andalucía, 11 - Getafe, Madrid</p>
              </div>
            </div>

            {/* Directions */}
            <div className="mt-6">
              <a
                href="https://maps.google.com/?q=Calle+Andalucía+11+Getafe+Madrid"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 bg-black/50 hover:bg-gradient-to-r hover:from-yellow-400/20 hover:via-orange-500/20 hover:to-red-600/20 border border-orange-500/30 hover:border-orange-500 text-orange-400 hover:text-white py-3 rounded-xl font-semibold transition-all duration-300"
              >
                <MapPin size={20} />
                <span>Cómo Llegar</span>
              </a>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-yellow-400/10 via-orange-500/10 to-red-600/10 backdrop-blur-sm border border-orange-500/20 rounded-3xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">¿Listo para tu próximo tatuaje?</h3>
            <p className="text-gray-300 mb-6 text-lg">
              En Some Tattoo convertimos tus ideas en arte permanente. Nuestro equipo de artistas profesionales 
              está listo para crear contigo el tatuaje de tus sueños en un ambiente seguro y creativo.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-orange-400 mb-2">500+</div>
                <div className="text-gray-300">Tatuajes realizados</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-400 mb-2">100%</div>
                <div className="text-gray-300">Satisfacción garantizada</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-400 mb-2">3+</div>
                <div className="text-gray-300">Años de experiencia</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;