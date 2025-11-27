import { useState } from 'react';

const Requirements = () => {
  const [selectedPhase, setSelectedPhase] = useState(0);
  const [hoveredPhase, setHoveredPhase] = useState(null);

  // Componentes de iconos SVG de Flowbite
  const Icons = {
    Bed: () => (
      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 8a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v2H3V8Zm0 4h14v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3Zm2-6a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/>
      </svg>
    ),
    Food: () => (
      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path d="M12.5 1a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 1 0V2h1v2.5a.5.5 0 0 0 1 0v-3a.5.5 0 0 0-.5-.5h-2Zm0 5a.5.5 0 0 0-.5.5v11a.5.5 0 0 0 1 0v-11a.5.5 0 0 0-.5-.5Zm-5-5a.5.5 0 0 0-.5.5v5A1.5 1.5 0 0 0 8.5 8v9.5a.5.5 0 0 0 1 0V8A1.5 1.5 0 0 0 11 6.5v-5a.5.5 0 0 0-.5-.5h-3Z"/>
      </svg>
    ),
    Plane: () => (
      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path d="M18.4 5.6a1 1 0 0 0-1.4-1.4l-5 5L7 6.4V3a1 1 0 0 0-1.7-.7L1.6 5.9a1 1 0 0 0 0 1.4l3.7 3.7-3 3a1 1 0 0 0 0 1.4l1.4 1.4a1 1 0 0 0 1.4 0l3-3 3.7 3.7a1 1 0 0 0 1.4 0l3.6-3.6a1 1 0 0 0 0-1.4L13.6 9l5-5Z"/>
      </svg>
    ),
    Pencil: () => (
      <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z"/>
      </svg>
    ),
    Book: () => (
      <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z"/>
      </svg>
    ),
    Graduate: () => (
      <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/>
      </svg>
    ),
    Check: () => (
      <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
      </svg>
    ),
    Rocket: () => (
      <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd"/>
      </svg>
    ),
  };

  const benefits = [
    {
      id: 1,
      icon: "🛏️",
      title: "Hospedaje incluido para participantes",
    },
    {
      id: 2,
      icon: "🍽️",
      title: "Comidas cubiertas parcialmente",
    },
    {
      id: 3,
      icon: "✈️",
      title: "Apoyo económico para transporte*",
      note: "*sujeto a la disponibilidad de fondos",
    },
  ];

  const timeline = [
    {
      id: 0,
      period: "Enero",
      title: "Inscripción",
      color: "cyan",
      icon: "Pencil",
      content: {
        title: "Fecha límite del curso",
        description: "La fecha límite para inscribirse es el 31 de enero de 2026.",
        note: "Asegúrate de inscribirte a tiempo para participar en el Hackathon.",
      }
    },
    {
      id: 1,
      period: "Marzo",
      title: "Cursos",
      color: "blue",
      icon: "Book",
      content: {
        title: "Curso de Preparación",
        description: "Curso intensivo sobre computación cuántica y herramientas necesarias para el hackathon.",
        note: "La participación en el curso es obligatoria para todos los participantes seleccionados.",
      }
    },
    {
      id:2,
      period: "Abril",
      title: "Selección y Notificación",
      color: "cyan",
      icon: "Book",
      content: {
        title: "Selección y Notificación",
        description: "Selección de participantes y notificación a los seleccionados.",
        note: "Los participantes serán notificados por correo electrónico.",
      }
    },
    {
      id: 3,
      period: "28, 29, 30 y 1ro de Julio",
      title: "Hackathon",
      color: "orange",
      icon: "Rocket",
      content: {
        title: "Quantum Climate Hackathon",
        description: "Evento presencial de cuatro días donde los equipos trabajarán intensivamente en el desarrollo de soluciones innovadoras usando computación cuántica.",
        note: "Durante el hackathon tendrás la oportunidad de trabajar con mentores expertos, asistir a charlas técnicas y presentar tu proyecto ante un panel de jueces.",
      }
    }
  ];

  const activePhase = hoveredPhase !== null ? hoveredPhase : selectedPhase;
  const currentPhase = timeline[activePhase];

  return (
    <section id="requisitos" className="py-20 bg-gradient-to-b from-white to-gray-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Título principal */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8" style={{ color: '#A67C52' }}>
            Una hackathon presencial, colaborativa y desafiante
          </h2>
        </div>

        {/* Tarjeta principal de información */}
        <div className="bg-white rounded-3xl shadow-xl p-8 sm:p-12 mb-16 border border-gray-200">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Columna izquierda - Descripción */}
            <div className="space-y-6">
              <p className="text-gray-700 text-lg leading-relaxed">
                La hackathon se realizará de forma presencial en Puebla, México, del{' '}
                <span className="font-bold" style={{ color: '#A67C52' }}>28, 29, 30 de junio y 1 de julio</span> de 2026.
              </p>
              
              <p className="text-gray-700 text-lg leading-relaxed">
                La participación es obligatoria durante los tres días. Los equipos estarán integrados por 8 hackers y 2 mentores, 
                organizados por el comité dentro del grupo de personas seleccionadas y anunciados con anticipación para facilitar 
                la coordinación previa.
              </p>
            </div>

            {/* Columna derecha - Detalles del evento */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-2xl"><svg className="w-[30px] h-[30px] text-[#A67C52]" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m8.032 12 1.984 1.984 4.96-4.96m4.55 5.272.893-.893a1.984 1.984 0 0 0 0-2.806l-.893-.893a1.984 1.984 0 0 1-.581-1.403V7.04a1.984 1.984 0 0 0-1.984-1.984h-1.262a1.983 1.983 0 0 1-1.403-.581l-.893-.893a1.984 1.984 0 0 0-2.806 0l-.893.893a1.984 1.984 0 0 1-1.403.581H7.04A1.984 1.984 0 0 0 5.055 7.04v1.262c0 .527-.209 1.031-.581 1.403l-.893.893a1.984 1.984 0 0 0 0 2.806l.893.893c.372.372.581.876.581 1.403v1.262a1.984 1.984 0 0 0 1.984 1.984h1.262c.527 0 1.031.209 1.403.581l.893.893a1.984 1.984 0 0 0 2.806 0l.893-.893a1.985 1.985 0 0 1 1.403-.581h1.262a1.984 1.984 0 0 0 1.984-1.984V15.7c0-.527.209-1.031.581-1.403Z"/>
                </svg>
                </span>
                <div>
                  <h3 className="font-bold text-dark text-lg mb-1">Detalles del Evento</h3>
                </div>
              </div>
              
              <div className="space-y-3 ml-11">
                <div className="flex items-center gap-3">
                  <span className="text-2xl"><svg className="w-6 h-6 text-[#A67C52]" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 10h16M8 14h8m-4-7V4M7 7V4m10 3V4M5 20h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z"/>
                    </svg>
                    </span>
                  <p className="text-gray-700 font-medium">28,29,30 de Junio y 1 de Julio, 2026</p>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className="text-2xl"><svg className="w-6 h-6 text-[#A67C52]" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/>
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.8 13.938h-.011a7 7 0 1 0-11.464.144h-.016l.14.171c.1.127.2.251.3.371L12 21l5.13-6.248c.194-.209.374-.429.54-.659l.13-.155Z"/>
                  </svg>
                  </span>
                  <p className="text-gray-700 font-medium">Puebla, México</p>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className="text-2xl"><svg className="w-6 h-6 text-[#A67C52]" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="M16 19h4a1 1 0 0 0 1-1v-1a3 3 0 0 0-3-3h-2m-2.236-4a3 3 0 1 0 0-4M3 18v-1a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Zm8-10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/>
                  </svg>
                  </span>
                  <p className="text-gray-700 font-medium">8 hackers + 2 mentores por equipo</p>
                </div>
              </div>
            </div>
          </div>

          {/* Nota sobre el idioma */}
          <div className="mt-8 bg-amber-50 border border-amber-200 rounded-xl p-6">
            <p className="text-gray-700 text-center leading-relaxed">
              El evento será principalmente en español, aunque algunas actividades serán en inglés, y el{' '}
              <span className="font-bold" style={{ color: '#A67C52' }}>pitch final se presentará en inglés.</span>
            </p>
          </div>
        </div>

        {/* Tarjetas de beneficios */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {benefits.map((benefit) => (
            <div
              key={benefit.id}
              className="bg-white border-2 border-dark rounded-3xl p-8 transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:border-amber-600 cursor-pointer group"
            >
              {/* Ícono */}
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl transition-all duration-300" style={{ backgroundColor: '#A67C52' }}>
                  <span className="filter brightness-0 invert">{benefit.icon}</span>
                </div>
              </div>

              {/* Título */}
              <h3 className="text-xl font-bold text-dark text-center mb-2">
                {benefit.title}
              </h3>

              {/* Nota adicional si existe */}
              {benefit.note && (
                <p className="text-sm text-gray-500 text-center italic mt-2">
                  {benefit.note}
                </p>
              )}
            </div>
          ))}
        </div>


        {/* Timeline Interactivo - Diseño Moderno */}
        <div className="mt-20">
          <br></br>

          {/* Timeline Horizontal */}
          <div className="relative">
            {/* Barra de progreso */}
            <div className="hidden lg:block absolute top-24 left-0 right-0 h-1 bg-gray-200">
              <div 
                className="h-full bg-gradient-to-r from-blue-500 via-green-500 to-orange-500 transition-all duration-500"
                style={{ width: `${((activePhase + 1) / timeline.length) * 100}%` }}
              ></div>
            </div>

            {/* Fases del timeline */}
            <div className="relative grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-2 mb-12 ">
              {/* Línea conectora horizontal (todos los dispositivos) 
              <div className="absolute top-[88px] left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-blue-900 to-blue-200 z-0"></div>*/}
              
              {timeline.map((phase, index) => {
                const isActive = activePhase === phase.id;
                const IconComponent = Icons[phase.icon];
                
                return (
                  <div 
                    key={phase.id}
                    className="relative flex flex-col items-center cursor-pointer group z-10"
                    onClick={() => setSelectedPhase(phase.id)}
                    onMouseEnter={() => setHoveredPhase(phase.id)}
                    onMouseLeave={() => setHoveredPhase(null)}
                  >
                    {/* Badge de período */}
                    <div className={`px-4 py-2 rounded-full text-sm font-semibold mb-4 transition-all duration-300 whitespace-nowrap ${
                      isActive
                        ? 'bg-blue-900 text-white scale-110 shadow-lg'
                        : 'bg-gray-800 text-white group-hover:bg-gray-700'
                    }`}>
                      {phase.period}
                    </div>

                    {/* Punto en la línea con icono SVG */}
                    <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-3 transition-all duration-300 border-4 border-white shadow-lg ${
                      isActive 
                        ? 'bg-blue-900 scale-125 shadow-2xl'
                        : 'bg-gray-100 group-hover:bg-gray-200 group-hover:scale-110'
                    }`}>
                      <div className={isActive ? 'text-white' : 'text-gray-600 group-hover:text-blue-600'}>
                        {IconComponent && <IconComponent />}
                      </div>
                    </div>

                    {/* Título */}
                    <h4 className={`text-center font-bold transition-all duration-300 ${
                      isActive ? 'text-blue-600 text-lg' : 'text-gray-600 text-base group-hover:text-blue-600'
                    }`}>
                      {phase.title}
                    </h4>
                  </div>
                );
              })}
            </div>

            {/* Tarjeta de información detallada */}
            <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-2xl p-8 md:p-10 border-2 border-gray-200 transition-all duration-500 hover:shadow-3xl">
              <div className="max-w-3xl mx-auto">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-[#2C7259] flex items-center justify-center shadow-lg">
                    <div className="text-white">
                      {(() => {
                        const IconComponent = Icons[currentPhase.icon];
                        return IconComponent ? <IconComponent /> : null;
                      })()}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl md:text-3xl font-bold bg-[#2C7259] bg-clip-text text-transparent mb-2">
                      {currentPhase.content.title}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                      <span>{currentPhase.period}</span>
                    </div>
                  </div>
                </div>

                <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                  {currentPhase.content.description}
                </p>

                <div className="bg-[#E5F2E4] rounded-2xl p-6 border-l-4 border-[#2C7259]">
                  <div className="flex items-start gap-3">
                    <p className="text-gray-700 font-medium leading-relaxed">
                      {currentPhase.content.note}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Indicador visual */}
            <div className="text-center mt-8">
              <p className="text-gray-500 text-sm">
                {hoveredPhase !== null ? 'Haz clic para fijar esta fase' : 'Pasa el cursor o haz clic en cada fase'}
              </p>
            </div>
          </div>
        </div>


      </div>
    </section>
  );
};

export default Requirements;