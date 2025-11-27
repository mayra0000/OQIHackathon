import { useState, useEffect } from 'react';

const SDGSection = () => {
  const [activeCard, setActiveCard] = useState(0);
  const [hoveredCard, setHoveredCard] = useState(null);

  const sdgCards = [
    {
      id: 1,
      icon: '/icons/sdg-water.png',
      title: "Agua limpia y saneamiento",
      description: "Garantizar la disponibilidad de agua limpia y el acceso a servicios de saneamiento para todas las personas, protegiendo así la salud y el medioambiente.",
      activeBgColor: "bg-cyan-100",
      activeIconBgColor: "bg-cyan-500",
    },
    {
      id: 2,
      icon: '/icons/sdg-cities.png',
      title: "Ciudades y comunidades sostenibles",
      description: "Promover comunidades inclusivas, seguras, resilientes y sostenibles mediante la planificación urbana inteligente y la innovación social.",
      activeBgColor: "bg-orange-100",
      activeIconBgColor: "bg-orange-500",
    },
    {
      id: 3,
      icon: "/icons/sdg-climate.png",
      title: "Acción por el clima",
      description: "Tomar medidas urgentes para combatir el cambio climático y sus impactos, fomentando la conciencia y la acción global.",
      activeBgColor: "bg-green-100",
      activeIconBgColor: "bg-green-500",
    },
  ];

  // Animación automática cada 3 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCard((prev) => (prev + 1) % sdgCards.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [sdgCards.length]);

  // Determinar si una tarjeta debe estar activa
  const isCardActive = (index) => {
    return hoveredCard !== null ? hoveredCard === index : activeCard === index;
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Título */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark mb-4">
            Conectando con los
          </h2>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-6">
            Objetivos de Desarrollo Sostenible
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explora cómo la tecnología y la innovación pueden contribuir a un futuro más justo y sostenible.
          </p>
        </div>

        {/* Tarjetas de ODS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sdgCards.map((card, index) => {
            const isActive = isCardActive(index);
            
            return (
              <div
                key={card.id}
                className={`rounded-3xl p-8 transition-all duration-500 cursor-pointer ${
                  isActive
                    ? `${card.activeBgColor} shadow-2xl scale-105`
                    : 'bg-blue-50 shadow-md scale-100'
                }`}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Ícono */}
                <div className="flex justify-center mb-6">
                  <div 
                    className={`w-24 h-24 rounded-3xl flex items-center justify-center transition-all duration-500 shadow-lg p-4 ${
                      isActive
                        ? card.activeIconBgColor
                        : 'bg-blue-200'
                    }`}
                  >
                    <img 
                      src={card.icon} 
                      alt={card.title} 
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>

                {/* Título */}
                <h3 className="text-xl font-bold text-dark text-center mb-4">
                  {card.title}
                </h3>

                {/* Descripción */}
                <p className="text-gray-700 text-center leading-relaxed">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SDGSection;