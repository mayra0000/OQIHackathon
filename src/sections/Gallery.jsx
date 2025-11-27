import { useState, useEffect } from 'react';

// Iconos SVG
const Icons = {
  ChevronLeft: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>,
  ChevronRight: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>,
  ExternalLink: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>,
  Camera: () => <svg className="w-[30px] h-[30px] text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m3 16 5-7 6 6.5m6.5 2.5L16 13l-4.286 6M14 10h.01M4 19h16a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z"/></svg>

};

const Gallery = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // URLs
  const images = [
    {
      url: "https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=1200&auto=format&fit=crop",
      alt: "Hackers trabajando en equipo"
    },
    {
      url: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=1200&auto=format&fit=crop",
      alt: "Presentación de proyectos"
    },
    {
      url: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1200&auto=format&fit=crop",
      alt: "Mentores ayudando a participantes"
    },
    {
      url: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?q=80&w=1200&auto=format&fit=crop",
      alt: "Foto grupal del evento"
    },
    {
      url: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1200&auto=format&fit=crop",
      alt: "Networking y colaboración"
    },
    {
      url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop",
      alt: "Equipos diversos"
    }
  ];

  // Cambio automático de slides cada 5 segundos
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const prevSlide = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? images.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const nextSlide = () => {
    const isLastSlide = currentIndex === images.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  const goToSlide = (slideIndex) => {
    setCurrentIndex(slideIndex);
  };

  const brandColor = '#A67C52';

  return (
    <section id="fotos" className="py-20 bg-gradient-to-br from-slate-50 via-purple-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Encabezado de la sección */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            
            <div className="p-3 rounded-2xl">
            <svg className="w-[50px] h-[50px]" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                <defs><linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3B82F6" /> {/* Azul (Tailwind blue-500) */}
                    <stop offset="100%" stopColor="#9333EA" /> {/* Morado (Tailwind purple-600) */}
                </linearGradient></defs>
                <path stroke="url(#gradient)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m3 16 5-7 6 6.5m6.5 2.5L16 13l-4.286 6M14 10h.01M4 19h16a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z"/>
            </svg>
            </div>

          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Galería de Fotos
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Revive los mejores momentos del Quantum Hackathon LATAM. Innovación, trabajo en equipo y soluciones para el futuro.
          </p>
        </div>

        {/* --- Carrusel Principal --- */}
        <div className="max-w-5xl mx-auto">
          <div className="relative group bg-white p-2 sm:p-4 rounded-[2rem] shadow-xl border border-gray-100">
            
            {/* Imagen Principal */}
            <div className="w-full h-[300px] sm:h-[500px] rounded-3xl overflow-hidden relative">
              <div 
                style={{ backgroundImage: `url(${images[currentIndex].url})` }}
                className="w-full h-full bg-center bg-cover duration-500 ease-in-out transition-all transform hover:scale-105"
              >
                {/* Overlay gradiente sutil para mejorar contraste de controles si es necesario */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>

              {/* Controles de Navegación */}
              <div className="absolute inset-0 flex items-center justify-between p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button 
                  onClick={prevSlide} 
                  className="bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg backdrop-blur-sm transition-all hover:scale-110"
                >
                  <Icons.ChevronLeft />
                </button>
                <button 
                  onClick={nextSlide} 
                  className="bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg backdrop-blur-sm transition-all hover:scale-110"
                >
                  <Icons.ChevronRight />
                </button>
              </div>

              {/* Indicador de posición (texto) */}
              <div className="absolute bottom-4 right-6 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-medium">
                {currentIndex + 1} / {images.length}
              </div>
            </div>

            {/* Paginación (Dots) */}
            <div className="flex justify-center py-6 gap-2">
              {images.map((slide, slideIndex) => (
                <div
                  key={slideIndex}
                  onClick={() => goToSlide(slideIndex)}
                  className={`transition-all duration-300 cursor-pointer rounded-full ${
                    currentIndex === slideIndex ? 'w-8' : 'w-2'
                  } h-2`}
                  style={{ backgroundColor: currentIndex === slideIndex ? brandColor : '#CBD5E1' }}
                ></div>
              ))}
            </div>
          </div>

          {/* --- Tira de Miniaturas (Replica visual de la primera imagen) --- */}
          <div className="mt-8 grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-4 px-2">
            {images.map((image, idx) => (
              <div 
                key={idx}
                onClick={() => goToSlide(idx)}
                className={`relative rounded-xl overflow-hidden cursor-pointer h-20 sm:h-24 shadow-md transition-all duration-300 ${
                  currentIndex === idx 
                    ? 'ring-4 ring-offset-2 scale-105' 
                    : 'opacity-60 hover:opacity-100 hover:scale-105'
                }`}
                style={{ 
                  ringColor: brandColor, 
                  '--tw-ring-color': currentIndex === idx ? brandColor : 'transparent' 
                }}
              >
                <img 
                  src={image.url} 
                  alt={image.alt} 
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* Botón de Acción*/}
          <div className="mt-12 text-center">
            <a 
              href="#" 
              className="inline-flex items-center gap-2 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
              style={{ backgroundColor: brandColor }}
            >
              <span>Ver todas las fotos</span>
              <Icons.ExternalLink />
            </a>
            <p className="mt-4 text-sm text-gray-400">
              {images.length} fotos en esta selección
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Gallery;