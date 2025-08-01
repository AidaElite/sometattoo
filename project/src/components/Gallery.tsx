import React, { useState } from 'react';
import { Filter, X, ZoomIn } from 'lucide-react';

interface TattooImage {
  id: number;
  src: string;
  alt: string;
  style: string;
  bodyPart: string;
  artist: string;
}

// Usando imágenes de Pexels relacionadas con tatuajes
const tattooImages: TattooImage[] = [
  {
    id: 1,
    src: "https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=500",
    alt: "Tatuaje realista en brazo",
    style: "realismo",
    bodyPart: "brazo",
    artist: "Some Tattoo"
  },
  {
    id: 2,
    src: "https://images.pexels.com/photos/1040946/pexels-photo-1040946.jpeg?auto=compress&cs=tinysrgb&w=500",
    alt: "Tatuaje geométrico en espalda",
    style: "geometrico",
    bodyPart: "espalda",
    artist: "Some Tattoo"
  },
  {
    id: 3,
    src: "https://images.pexels.com/photos/1040947/pexels-photo-1040947.jpeg?auto=compress&cs=tinysrgb&w=500",
    alt: "Tatuaje tradicional en pierna",
    style: "tradicional",
    bodyPart: "pierna",
    artist: "Some Tattoo"
  },
  {
    id: 4,
    src: "https://images.pexels.com/photos/1040948/pexels-photo-1040948.jpeg?auto=compress&cs=tinysrgb&w=500",
    alt: "Tatuaje blackwork en brazo",
    style: "blackwork",
    bodyPart: "brazo",
    artist: "Some Tattoo"
  },
  {
    id: 5,
    src: "https://images.pexels.com/photos/1040949/pexels-photo-1040949.jpeg?auto=compress&cs=tinysrgb&w=500",
    alt: "Tatuaje lineal en muñeca",
    style: "lineal",
    bodyPart: "mano",
    artist: "Some Tattoo"
  },
  {
    id: 6,
    src: "https://images.pexels.com/photos/1040950/pexels-photo-1040950.jpeg?auto=compress&cs=tinysrgb&w=500",
    alt: "Tatuaje acuarela en hombro",
    style: "acuarela",
    bodyPart: "hombro",
    artist: "Some Tattoo"
  }
];

const Gallery = () => {
  const [selectedFilter, setSelectedFilter] = useState('todos');
  const [selectedImage, setSelectedImage] = useState<TattooImage | null>(null);

  const styles = ['todos', 'realismo', 'geometrico', 'tradicional', 'blackwork', 'lineal', 'acuarela'];
  const bodyParts = ['todos', 'brazo', 'pierna', 'espalda', 'hombro', 'mano'];

  const filteredImages = tattooImages.filter(image => {
    if (selectedFilter === 'todos') return true;
    return image.style === selectedFilter || image.bodyPart === selectedFilter;
  });

  return (
    <section id="galeria" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 bg-clip-text text-transparent">
              Nuestros Trabajos
            </span>
          </h2>
          <p className="text-xl text-gray-300">Explora nuestra galería de tatuajes únicos y personalizados</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <div className="flex items-center space-x-2 text-orange-400 mb-4">
            <Filter size={20} />
            <span className="font-semibold">Filtrar por:</span>
          </div>
          
          <div className="flex flex-wrap justify-center gap-2">
            {[...styles, ...bodyParts.slice(1)].map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedFilter === filter
                    ? 'bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 text-black'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-orange-400'
                }`}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image) => (
            <div
              key={image.id}
              className="group relative overflow-hidden rounded-2xl bg-gray-800 aspect-square cursor-pointer transform hover:scale-105 transition-all duration-300"
              onClick={() => setSelectedImage(image)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-bold text-lg mb-1">{image.alt}</h3>
                  <p className="text-orange-400 text-sm">Por {image.artist}</p>
                </div>
                <div className="absolute top-4 right-4">
                  <ZoomIn className="text-white w-6 h-6" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            <div className="relative max-w-4xl max-h-full">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white hover:text-orange-400 transition-colors"
              >
                <X size={32} />
              </button>
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="max-w-full max-h-full object-contain rounded-lg"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-lg">
                <h3 className="text-white font-bold text-xl mb-2">{selectedImage.alt}</h3>
                <p className="text-orange-400">Estilo: {selectedImage.style} | Zona: {selectedImage.bodyPart}</p>
                <p className="text-gray-300">Artista: {selectedImage.artist}</p>
              </div>
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="https://wa.me/34644437845"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 text-black px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl hover:shadow-orange-500/25 transform hover:scale-105 transition-all duration-300"
          >
            <span>¿Te gusta lo que ves? ¡Hablemos!</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Gallery;