import { useState, useEffect } from 'react';

const EventInfo = () => {
  const [activeLetter, setActiveLetter] = useState(0);
  
  // Texto de ubicación
  const locationText = "PUEBLA";
  
  // Array de imágenes - una para cada letra
  const images = [
    "/src/assets/images/location/image1.jpg",  // Para P
    "/src/assets/images/location/image2.jpg",  // Para U
    "/src/assets/images/location/image3.jpg",  // Para E
    "/src/assets/images/location/image4.jpeg",  // Para B
    "/src/assets/images/location/image5.jpg",  // Para L
    "/src/assets/images/location/image6.jpg",  // Para A
  ];

  // Animación automática cada 2 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveLetter((prev) => (prev + 1) % locationText.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [locationText.length]);

  return (
    <section id="evento" className="py-20 bg-gradient-to-b from-[#FBF8F3] to-[#F5F1E8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Título principal */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark mb-4">
            2025 - Año Internacional de la Ciencia y Tecnología
          </h2>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark">
            Cuántica
          </h2>
          <div className="w-24 h-1 bg-orange-400 mx-auto mt-6"></div>
        </div>

        {/* Contenido en dos columnas */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Columna izquierda - Información */}
          <div className="space-y-8">
            {/* Tarjeta principal */}
            <div className="bg-white rounded-3xl shadow-lg p-8 border border-orange-200">
              <div className="flex items-start gap-4 mb-6">
                <div className="text-4xl">ψM</div>
                <h3 className="text-2xl font-bold text-dark">
                  Quantum Hackathon LATAM 2026
                </h3>
              </div>
              
              <p className="text-lg leading-relaxed">
              <span className="text-green-600 font-bold">Quantum Hackathon LATAM 2026 </span>
              <span className="text-gray-700"> 
                es una iniciativa de la BUAP, 
                organizada en colaboración con el Open Quantum Institute 
                (CERN), como parte de las actividades para el Año 
                Internacional de la Ciencia y Tecnología Cuántica, 
                declarado por UNESCO.
              </span>
            </p>
            </div>

            {/* Logos de organizadores */}
            <div className="grid grid-cols-3 gap-6">
              {/* Logo 1 */}
              <div className="bg-white rounded-2xl shadow-md p-6 border border-orange-200 flex items-center justify-center hover:shadow-lg transition-all transform hover:scale-110 transition-shadow">
                <img 
                  src="/sponsors/quantum-logo.png" 
                  alt="International Year of Quantum Science and Technology" 
                  className="w-full h-auto object-contain"
                />
              </div>

              {/* Logo 2 */}
              <div className="bg-white rounded-2xl shadow-md p-6 border border-blue-200 flex items-center justify-center hover:shadow-lg transition-all transform hover:scale-110 transition-shadow">
                <img 
                  src="/sponsors/oqi-logo.png" 
                  alt="Open Quantum Institute" 
                  className="w-full h-auto object-contain"
                />
              </div>

              {/* Logo 3 */}
              <div className="bg-white rounded-2xl shadow-md p-6 border border-green-200 flex items-center justify-center hover:shadow-lg transition-all transform hover:scale-110 transition-shadow">
                <img 
                  src="/sponsors/buap-logo.jpg" 
                  alt="Benemérita Universidad Autónoma de Puebla" 
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>

          {/* Columna derecha - Imagen y ubicación */}
          <div className="flex flex-col items-center space-y-8">
            {/* Imagen circular */}
            <div className="relative">
              <div className="w-80 h-80 rounded-full overflow-hidden shadow-2xl border-8 border-white">
                <img 
                  src={images[activeLetter]}
                  alt="Puebla" 
                  className="w-full h-full object-cover transition-all duration-700"
                  key={activeLetter}
                />
              </div>
            </div>

            {/* Texto de ubicación con animación */}
            <div className="text-center space-y-2">
              <h3 className="text-4xl font-bold tracking-widest flex justify-center">
                {locationText.split('').map((letter, index) => (
                  <span
                    key={index}
                    className={`transition-all duration-500 inline-block ${
                      activeLetter === index
                        ? 'text-success scale-125 -translate-y-1'
                        : 'text-gray-400 scale-100'
                    }`}
                  >
                    {letter}
                  </span>
                ))}
              </h3>
              <p className="text-xl text-gray-600 font-medium">México</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventInfo;