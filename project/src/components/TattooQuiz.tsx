import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Sparkles } from 'lucide-react';

interface QuizStep {
  id: number;
  question: string;
  options: { value: string; label: string; icon?: string }[];
}

const quizSteps: QuizStep[] = [
  {
    id: 1,
    question: "¿En qué zona del cuerpo te gustaría tu tatuaje?",
    options: [
      { value: "brazo", label: "Brazo", icon: "💪" },
      { value: "pierna", label: "Pierna", icon: "🦵" },
      { value: "espalda", label: "Espalda", icon: "🔙" },
      { value: "pecho", label: "Pecho", icon: "❤️" },
      { value: "cuello", label: "Cuello", icon: "👔" },
      { value: "mano", label: "Mano", icon: "✋" }
    ]
  },
  {
    id: 2,
    question: "¿Qué tamaño prefieres?",
    options: [
      { value: "pequeño", label: "Pequeño (2-5cm)", icon: "🔸" },
      { value: "mediano", label: "Mediano (5-15cm)", icon: "🔶" },
      { value: "grande", label: "Grande (15-30cm)", icon: "🔷" },
      { value: "cobertura", label: "Cobertura completa", icon: "🎨" }
    ]
  },
  {
    id: 3,
    question: "¿Qué estilo te atrae más?",
    options: [
      { value: "realismo", label: "Realismo", icon: "📸" },
      { value: "lineal", label: "Lineal/Minimalista", icon: "📏" },
      { value: "geometrico", label: "Geométrico", icon: "🔺" },
      { value: "tradicional", label: "Tradicional", icon: "⚓" },
      { value: "blackwork", label: "Blackwork", icon: "⚫" },
      { value: "acuarela", label: "Acuarela", icon: "🎨" }
    ]
  },
  {
    id: 4,
    question: "¿Qué te inspira?",
    options: [
      { value: "animal", label: "Animales", icon: "🦁" },
      { value: "floral", label: "Flores/Naturaleza", icon: "🌸" },
      { value: "mistico", label: "Místico/Espiritual", icon: "🔮" },
      { value: "personal", label: "Historia personal", icon: "💭" },
      { value: "abstracto", label: "Arte abstracto", icon: "🎭" },
      { value: "cultural", label: "Símbolos culturales", icon: "🏛️" }
    ]
  },
  {
    id: 5,
    question: "¿Cuál es tu presupuesto aproximado?",
    options: [
      { value: "50-100", label: "50€ - 100€", icon: "💰" },
      { value: "100-200", label: "100€ - 200€", icon: "💵" },
      { value: "200-400", label: "200€ - 400€", icon: "💸" },
      { value: "400+", label: "Más de 400€", icon: "💎" }
    ]
  }
];

const TattooQuiz = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = (value: string) => {
    setAnswers({ ...answers, [quizSteps[currentStep].id]: value });
    
    if (currentStep < quizSteps.length - 1) {
      setTimeout(() => setCurrentStep(currentStep + 1), 300);
    } else {
      setTimeout(() => setShowResults(true), 300);
    }
  };

  const goBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers({});
    setShowResults(false);
  };

  const getRecommendation = () => {
    const style = answers[3];
    const zone = answers[1];
    const inspiration = answers[4];
    
    return {
      title: `Tatuaje ${style} en ${zone}`,
      description: `Basado en tus respuestas, te recomendamos un diseño ${style} con temática ${inspiration}. Perfecto para la zona del ${zone} que elegiste.`,
      estimatedTime: "2-4 horas",
      estimatedPrice: answers[5] || "Consultar"
    };
  };

  if (showResults) {
    const recommendation = getRecommendation();
    
    return (
      <section id="cuestionario" className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-gradient-to-br from-yellow-400/10 via-orange-500/10 to-red-600/10 backdrop-blur-sm border border-orange-500/20 rounded-3xl p-8">
              <Sparkles className="w-16 h-16 text-orange-400 mx-auto mb-6" />
              <h3 className="text-3xl font-bold text-white mb-4">¡Tu Tatuaje Ideal!</h3>
              
              <div className="bg-black/50 rounded-2xl p-6 mb-6">
                <h4 className="text-xl font-bold text-orange-400 mb-2">{recommendation.title}</h4>
                <p className="text-gray-300 mb-4">{recommendation.description}</p>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-orange-500/10 rounded-lg p-3">
                    <div className="text-orange-400 font-semibold">Tiempo estimado</div>
                    <div className="text-white">{recommendation.estimatedTime}</div>
                  </div>
                  <div className="bg-orange-500/10 rounded-lg p-3">
                    <div className="text-orange-400 font-semibold">Precio estimado</div>
                    <div className="text-white">{recommendation.estimatedPrice}</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://wa.me/34644437845"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 text-black px-8 py-3 rounded-full font-bold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                >
                  Reservar Consulta
                </a>
                <button
                  onClick={resetQuiz}
                  className="border-2 border-orange-500 text-orange-400 px-8 py-3 rounded-full font-bold hover:bg-orange-500 hover:text-black transition-all duration-300"
                >
                  Hacer de Nuevo
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="cuestionario" className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 bg-clip-text text-transparent">
              Encuentra tu Tatuaje Ideal
            </span>
          </h2>
          <p className="text-xl text-gray-300">Responde unas preguntas y descubre el diseño perfecto para ti</p>
        </div>

        <div className="max-w-2xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between text-sm text-gray-400 mb-2">
              <span>Pregunta {currentStep + 1} de {quizSteps.length}</span>
              <span>{Math.round(((currentStep + 1) / quizSteps.length) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${((currentStep + 1) / quizSteps.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Question */}
          <div className="bg-gradient-to-br from-yellow-400/10 via-orange-500/10 to-red-600/10 backdrop-blur-sm border border-orange-500/20 rounded-3xl p-8">
            <h3 className="text-2xl font-bold text-white mb-8 text-center">
              {quizSteps[currentStep].question}
            </h3>

            {/* Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {quizSteps[currentStep].options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleAnswer(option.value)}
                  className="bg-black/50 hover:bg-gradient-to-r hover:from-yellow-400/20 hover:via-orange-500/20 hover:to-red-600/20 border border-gray-600 hover:border-orange-500 rounded-xl p-4 text-left transition-all duration-300 transform hover:scale-105 group"
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{option.icon}</span>
                    <span className="text-white group-hover:text-orange-400 font-medium">
                      {option.label}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Navigation */}
            <div className="flex justify-between">
              <button
                onClick={goBack}
                disabled={currentStep === 0}
                className="flex items-center space-x-2 text-gray-400 hover:text-orange-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft size={20} />
                <span>Anterior</span>
              </button>
              
              <div className="text-gray-400">
                Selecciona una opción para continuar
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TattooQuiz;