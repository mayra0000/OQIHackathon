import { useState } from 'react';

const Schedule = () => {
  const [activeDay, setActiveDay] = useState(0);
  const [hoveredEvent, setHoveredEvent] = useState(null);

  // Componentes de iconos SVG de Flowbite
  const Icons = {
    Bus: () => (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 16.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Zm7 0a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Zm-11-6h10V7H4v3.5Zm0 2v1A1.5 1.5 0 0 0 5.5 15h9a1.5 1.5 0 0 0 1.5-1.5v-1H4ZM2 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7.5a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3V7Zm2-4.5a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5Z"/>
      </svg>
    ),
    Clipboard: () => (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path d="M5 3a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5Zm0 2h10v10H5V5Z"/>
        <path d="M8 1a1 1 0 0 0-1 1v1h6V2a1 1 0 1 0-2 0H9a1 1 0 0 0-1-1Z"/>
      </svg>
    ),
    Users: () => (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path d="M7 6a2 2 0 1 1 4 0 2 2 0 0 1-4 0Zm2-4a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.5 8c.6 0 1 .4 1 1v4c0 .6-.4 1-1 1h-11c-.6 0-1-.4-1-1v-4c0-.6.4-1 1-1h11Zm-11-2A3 3 0 0 0 .5 11v4a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3v-4a3 3 0 0 0-3-3h-11Z"/>
      </svg>
    ),
    Food: () => (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path d="M12.5 1a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 1 0V2h1v2.5a.5.5 0 0 0 1 0v-3a.5.5 0 0 0-.5-.5h-2Zm0 5a.5.5 0 0 0-.5.5v11a.5.5 0 0 0 1 0v-11a.5.5 0 0 0-.5-.5Zm-5-5a.5.5 0 0 0-.5.5v5A1.5 1.5 0 0 0 8.5 8v9.5a.5.5 0 0 0 1 0V8A1.5 1.5 0 0 0 11 6.5v-5a.5.5 0 0 0-.5-.5h-3Z"/>
      </svg>
    ),
    Target: () => (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm0 2a6 6 0 1 1 0 12 6 6 0 0 1 0-12Zm0 2a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z"/>
      </svg>
    ),
    Bulb: () => (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 2a6 6 0 0 0-5.9 7.1c.2 1 .7 1.9 1.4 2.6l.3.3V14a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-2a4 4 0 0 0 1.4-2.6A6 6 0 0 0 10 2Zm-3 10v2h6v-2H7Zm8-4.9c-.2.8-.6 1.5-1.2 2.1l-.6.5H6.8l-.6-.5c-.6-.6-1-1.3-1.2-2.1A4 4 0 1 1 15 7.1Z"/>
      </svg>
    ),
    Party: () => (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 1a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM7 8a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm6 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm-6 4.5c0-.3.2-.5.5-.5h5a.5.5 0 0 1 .4.8c-.8 1.2-2.2 2-3.9 2s-3-.8-3.9-2a.5.5 0 0 1 .4-.8h.5Z"/>
      </svg>
    ),
    Microphone: () => (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path d="M7 4a3 3 0 0 1 6 0v6a3 3 0 1 1-6 0V4Zm3-1a1 1 0 0 0-1 1v6a1 1 0 1 0 2 0V4a1 1 0 0 0-1-1Zm-5 7a1 1 0 0 1 1 1 4 4 0 0 0 8 0 1 1 0 1 1 2 0 6 6 0 0 1-5 5.9V18h2a1 1 0 1 1 0 2H7a1 1 0 1 1 0-2h2v-1.1A6 6 0 0 1 4 11a1 1 0 0 1 1-1Z"/>
      </svg>
    ),
    Chart: () => (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 3a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1H3Zm2 10V9h2v4H5Zm4 0V7h2v6H9Zm4 0v-3h2v3h-2Z"/>
      </svg>
    ),
    Trophy: () => (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path d="M5 2a1 1 0 0 0 0 2h1v3.5A4.5 4.5 0 0 0 9.5 12h1a4.5 4.5 0 0 0 3.5-4.5V4h1a1 1 0 1 0 0-2H5Zm3 2h4v3.5a2.5 2.5 0 0 1-2 2.45V16h2a1 1 0 1 1 0 2H8a1 1 0 1 1 0-2h2v-6.05a2.5 2.5 0 0 1-2-2.45V4Z"/>
      </svg>
    ),
    Sparkle: () => (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 1l2.5 6.5L19 10l-6.5 2.5L10 19l-2.5-6.5L1 10l6.5-2.5L10 1z"/>
      </svg>
    ),
    Plane: () => (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path d="M18.4 5.6a1 1 0 0 0-1.4-1.4l-5 5L7 6.4V3a1 1 0 0 0-1.7-.7L1.6 5.9a1 1 0 0 0 0 1.4l3.7 3.7-3 3a1 1 0 0 0 0 1.4l1.4 1.4a1 1 0 0 0 1.4 0l3-3 3.7 3.7a1 1 0 0 0 1.4 0l3.6-3.6a1 1 0 0 0 0-1.4L13.6 9l5-5Z"/>
      </svg>
    ),
  };

  const days = [
    {
      id: 0,
      label: "Domingo 28/06",
      date: "Domingo 28 de Junio, 2026",
      events: [
        { time: "8:30", title: "Sale bus de hotel a FIUM", icon: "Bus", color: "blue" },
        { time: "9:00", title: "Acreditaciones y comienzo trabajo", icon: "Clipboard", color: "green" },
        { time: "10:30", title: "Trabajo en equipo", icon: "Users", color: "orange" },
        { time: "13:00", title: "Almuerzo", icon: "Food", color: "purple" },
        { time: "14:00", title: "Lanzamiento del evento", icon: "Target", color: "red" },
        { time: "15:30", title: "Trabajo en equipo", icon: "Users", color: "orange" },
        { time: "17:00", title: "Propuesta de equipos", icon: "Bulb", color: "orange" },
        { time: "18:00", title: "Bus a After Bienvenida", icon: "Bus", color: "blue" },
        { time: "18:30", title: "After Bienvenida", icon: "Party", color: "blue" },
        { time: "20:30", title: "Bus a Hotel", icon: "Bus", color: "blue" },
      ]
    },
    {
      id: 1,
      label: "Lunes 29/06",
      date: "Lunes 29 de Junio, 2026",
      events: [
        { time: "8:30", title: "Sale bus de hotel a FIUM", icon: "Bus", color: "blue" },
        { time: "9:00", title: "Trabajo en equipo", icon: "Users", color: "orange" },
        { time: "13:00", title: "Almuerzo", icon: "Food", color: "purple" },
        { time: "14:00", title: "Charla - Panel", icon: "Microphone", color: "indigo" },
        { time: "17:00", title: "Pre presentación de Equipos", icon: "Chart", color: "yellow" },
        { time: "19:00", title: "Vuelve bus hotel", icon: "Bus", color: "blue" },
      ]
    },
    {
      id: 2,
      label: "Martes 30/06",
      date: "Martes 30 de Junio, 2026",
      events: [
        { time: "8:30", title: "Sale bus de hotel a FIUM", icon: "Bus", color: "blue" },
        { time: "9:00", title: "Trabajo en equipo", icon: "Users", color: "orange" },
        { time: "12:30", title: "Almuerzo", icon: "Food", color: "purple" },
        { time: "14:00", title: "Presentaciones finales y premiación", icon: "Trophy", color: "amber" },
        { time: "15:30", title: "Cierre", icon: "Sparkle", color: "pink" },
        { time: "16:30", title: "Bus a aeropuerto", icon: "Plane", color: "blue" },
      ]
    },
    {
      id: 3,
      label: "Miércoles 01/07",
      date: "Miércoles 01 de Julio, 2026",
      events: [
        { time: "8:30", title: "Sale bus de hotel a FIUM", icon: "Bus", color: "blue" },
        { time: "9:00", title: "Trabajo en equipo", icon: "Users", color: "orange" },
        { time: "12:30", title: "Almuerzo", icon: "Food", color: "purple" },
        { time: "14:00", title: "Presentaciones finales y premiación", icon: "Trophy", color: "amber" },
        { time: "15:30", title: "Cierre", icon: "Sparkle", color: "pink" },
        { time: "16:30", title: "Bus a aeropuerto", icon: "Plane", color: "blue" },
      ]
    }
  ];

  const currentDay = days[activeDay];

  const getColorClasses = (color, isHovered) => {
    const colors = {
      blue: isHovered ? 'bg-blue-200 border-blue-400 shadow-lg scale-105' : 'bg-blue-100 border-blue-200',
      green: isHovered ? 'bg-green-200 border-green-400 shadow-lg scale-105' : 'bg-green-100 border-green-200',
      orange: isHovered ? 'bg-orange-200 border-orange-400 shadow-lg scale-105' : 'bg-orange-100 border-orange-200',
      purple: isHovered ? 'bg-purple-200 border-purple-400 shadow-lg scale-105' : 'bg-purple-100 border-purple-200',
      red: isHovered ? 'bg-red-200 border-red-400 shadow-lg scale-105' : 'bg-red-100 border-red-200',
      indigo: isHovered ? 'bg-indigo-200 border-indigo-400 shadow-lg scale-105' : 'bg-indigo-100 border-indigo-200',
      yellow: isHovered ? 'bg-yellow-200 border-yellow-400 shadow-lg scale-105' : 'bg-yellow-100 border-yellow-200',
      amber: isHovered ? 'bg-amber-200 border-amber-400 shadow-lg scale-105' : 'bg-amber-100 border-amber-200',
      pink: isHovered ? 'bg-pink-200 border-pink-400 shadow-lg scale-105' : 'bg-pink-100 border-pink-200',
    };
    return colors[color] || colors.blue;
  };

  return (
    <section id="cronograma" className="py-20 bg-gradient-to-b from-gray-50 to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Título y descripción */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center bg-gradient-to-r from-blue-900 to-blue-500 bg-clip-text text-transparent mb-4">
            Cronograma del Evento
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-blue-900 to-blue-500 mx-auto mb-6"></div>
          <p className="text-center text-gray-600 mb-8">
            Horarios detallados para los tres días del Quantum Hackathon LATAM 2026
          </p>

          {/* Tabs de días */}
          <div className="flex flex-wrap justify-center gap-3">
            {days.map((day) => (
              <button
                key={day.id}
                onClick={() => setActiveDay(day.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeDay === day.id
                    ? 'bg-blue-900 text-white shadow-lg scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {day.label}
              </button>
            ))}
          </div>
        </div>

        {/* Timeline del día seleccionado */}
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
          {/* Encabezado del día */}
          <div className="mb-12 text-center">
            <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-900 to-blue-500 bg-clip-text text-transparent mb-2">
              {currentDay.label}
            </h3>
            <p className="text-gray-600 text-lg">{currentDay.date}</p>
          </div>

          {/* Eventos del día con timeline vertical mejorado */}
          <div className="relative">
            {/* Línea vertical del timeline */}
            <div className="absolute left-[52px] md:left-[72px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-900 via-blue-500 to-blue-300"></div>
            
            <div className="space-y-6">
              {currentDay.events.map((event, index) => {
                const isHovered = hoveredEvent === index;
                const IconComponent = Icons[event.icon];
                const isLast = index === currentDay.events.length - 1;
                
                return (
                  <div
                    key={index}
                    className="relative flex items-start gap-6 md:gap-8"
                    onMouseEnter={() => setHoveredEvent(index)}
                    onMouseLeave={() => setHoveredEvent(null)}
                  >
                    {/* Hora con estilo mejorado */}
                    <div className={`flex-shrink-0 w-16 md:w-24 text-right transition-all duration-300 ${
                      isHovered ? 'scale-105' : ''
                    }`}>
                      <div className={`inline-block px-3 py-1 rounded-lg font-bold text-sm md:text-base transition-all duration-300 ${
                        isHovered 
                          ? 'bg-blue-900 text-white shadow-lg' 
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {event.time}
                      </div>
                    </div>

                    {/* Icono circular en el timeline */}
                    <div className="relative flex-shrink-0 z-10">
                      <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isHovered 
                          ? 'bg-blue-900 shadow-xl scale-110 ring-4 ring-blue-200' 
                          : 'bg-blue-600 shadow-md'
                      }`}>
                        <div className="text-white">
                          {IconComponent && <IconComponent />}
                        </div>
                      </div>
                    </div>

                    {/* Tarjeta del evento mejorada */}
                    <div className={`flex-1 transition-all duration-300 ${
                      isHovered ? 'translate-x-2' : ''
                    }`}>
                      <div className={`rounded-2xl border-2 p-4 md:p-5 transition-all duration-300 cursor-pointer ${
                        isHovered 
                          ? `shadow-xl scale-[1.02] ${
                              event.color === 'blue' ? 'border-blue-400 bg-gradient-to-br from-blue-100 to-blue-50' :
                              event.color === 'green' ? 'border-green-400 bg-gradient-to-br from-green-100 to-green-50' :
                              event.color === 'orange' ? 'border-orange-400 bg-gradient-to-br from-orange-100 to-orange-50' :
                              event.color === 'purple' ? 'border-purple-400 bg-gradient-to-br from-purple-100 to-purple-50' :
                              event.color === 'red' ? 'border-red-400 bg-gradient-to-br from-red-100 to-red-50' :
                              event.color === 'indigo' ? 'border-indigo-400 bg-gradient-to-br from-indigo-100 to-indigo-50' :
                              event.color === 'yellow' ? 'border-yellow-400 bg-gradient-to-br from-yellow-100 to-yellow-50' :
                              event.color === 'amber' ? 'border-amber-400 bg-gradient-to-br from-amber-100 to-amber-50' :
                              event.color === 'pink' ? 'border-pink-400 bg-gradient-to-br from-pink-100 to-pink-50' :
                              'border-blue-400 bg-gradient-to-br from-blue-100 to-blue-50'
                            }`
                          : `shadow-md hover:shadow-lg ${
                              event.color === 'blue' ? 'border-blue-200 bg-blue-50' :
                              event.color === 'green' ? 'border-green-200 bg-green-50' :
                              event.color === 'orange' ? 'border-orange-200 bg-orange-50' :
                              event.color === 'purple' ? 'border-purple-200 bg-purple-50' :
                              event.color === 'red' ? 'border-red-200 bg-red-50' :
                              event.color === 'indigo' ? 'border-indigo-200 bg-indigo-50' :
                              event.color === 'yellow' ? 'border-yellow-200 bg-yellow-50' :
                              event.color === 'amber' ? 'border-amber-200 bg-amber-50' :
                              event.color === 'pink' ? 'border-pink-200 bg-pink-50' :
                              'border-blue-200 bg-blue-50'
                            }`
                      }`}>
                        <div className="flex items-center gap-3">
                          <h4 className={`font-semibold text-base md:text-lg transition-colors duration-300 ${
                            event.color === 'blue' ? 'text-blue-900' :
                            event.color === 'green' ? 'text-green-900' :
                            event.color === 'orange' ? 'text-orange-900' :
                            event.color === 'purple' ? 'text-purple-900' :
                            event.color === 'red' ? 'text-red-900' :
                            event.color === 'indigo' ? 'text-indigo-900' :
                            event.color === 'yellow' ? 'text-yellow-900' :
                            event.color === 'amber' ? 'text-amber-900' :
                            event.color === 'pink' ? 'text-pink-900' :
                            'text-blue-900'
                          }`}>
                            {event.title}
                          </h4>
                        </div>
                        
                        {/* Barra de color categoría */}
                        <div className={`mt-3 h-1 w-20 rounded-full transition-all duration-300 ${
                          isHovered ? 'w-32' : ''
                        } ${
                          event.color === 'blue' ? 'bg-blue-500' :
                          event.color === 'green' ? 'bg-green-500' :
                          event.color === 'orange' ? 'bg-orange-500' :
                          event.color === 'purple' ? 'bg-purple-500' :
                          event.color === 'red' ? 'bg-red-500' :
                          event.color === 'indigo' ? 'bg-indigo-500' :
                          event.color === 'yellow' ? 'bg-yellow-500' :
                          event.color === 'amber' ? 'bg-amber-500' :
                          event.color === 'pink' ? 'bg-pink-500' :
                          'bg-blue-500'
                        }`}></div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Schedule;