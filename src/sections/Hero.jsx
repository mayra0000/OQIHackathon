import React from 'react';

const Hero = () => {
  return (
    // Sección principal: Ocupa el 100% del ancho (w-full) y 100% de la altura de la pantalla (h-screen)
    <section 
      id="home"
      className="relative w-full h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{
        // Asegúrate de que esta ruta sea correcta en tu proyecto
        backgroundImage: "url('/src/assets/images/hero-bg.jpg')",
      }}
    >
      {/* 1. Overlay oscuro (para mejorar la legibilidad del texto blanco) */}
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>
      
      {/* 2. Contenido principal (textos) */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Título principal */}
        <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold text-white mb-6 leading-tight">
          Hackathon LATAM 2026
        </h1>
        
        {/* Subtítulo */}
        <h2 className="text-2xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-teal-400 mb-8">
          Quantum for Water System Solutions in Big Cities
        </h2>

      </div>

      {/* 3. Indicador de Scroll (flecha) */}
      <div className="absolute bottom-32 left-1/2 transform -translate-x-1/2 animate-bounce z-20">
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>

      {/* 4. SECCIÓN DE INFORMACIÓN INFERIOR (Anclada al fondo del Hero) */}
      <div 
        className="absolute bottom-0 w-full bg-white py-8 shadow-2xl z-30" // Aumenté el padding vertical a py-8
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* CAMBIO CLAVE para CENTRADO: Cambiado justify-between a justify-center y gap-6 a gap-10 */}
          <div className="flex flex-col lg:flex-row items-center justify-center gap-10"> 
            
            {/* Ubicación */}
            <div className="flex items-center gap-4"> {/* Aumenté el gap a 4 */}
              <div className="bg-blue-600 rounded-full p-4"> {/* Aumenté el padding del círculo a p-4 */}
                {/* Aumenté el tamaño del ícono de w-6 h-6 a w-8 h-8 */}
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div className="text-left text-gray-700">
                {/* Aumenté el tamaño del texto de text-lg a text-xl */}
                <p className="text-xl font-semibold">Puebla,</p> 
                <p className="text-xl font-semibold">México</p>
              </div>
            </div>

            {/* Separador vertical */}
            <div className="hidden lg:block w-px h-16 bg-gray-300"></div> {/* Aumenté la altura a h-16 */}

            {/* Fecha */}
            <div className="flex items-center gap-4"> {/* Aumenté el gap a 4 */}
              <div className="bg-blue-600 rounded-full p-4"> {/* Aumenté el padding del círculo a p-4 */}
                {/* Aumenté el tamaño del ícono de w-6 h-6 a w-8 h-8 */}
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="text-left text-gray-700">
                {/* Aumenté el tamaño del texto de text-lg a text-xl */}
                <p className="text-xl font-semibold">28-30 Junio</p>
                <p className="text-xl font-semibold">1 Julio</p>
              </div>
            </div>

            {/* Separador vertical */}
            <div className="hidden lg:block w-px h-16 bg-gray-300"></div> {/* Aumenté la altura a h-16 */}

            {/* Título del evento */}
            {/* Eliminé flex-grow para que no intente ocupar espacio extra, permitiendo el centrado. */}
            <div className="text-center lg:text-left"> 
              {/* Aumenté el tamaño del texto de text-xl lg:text-2xl a text-2xl lg:text-3xl */}
              <h2 className="text-2xl lg:text-3xl font-bold text-gray-800">Hackathon LATAM 2026:</h2>
              <h3 className="text-xl lg:text-2xl font-bold text-blue-600">Quantum for Water System Solutions in Big Cities</h3>
            </div>
            
          </div>
        </div>
      </div>
      
    </section>
  );
};

export default Hero;