const VideoSection = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Decoración superior */}
        <div className="flex items-center justify-center mb-8">
          <div className="h-0.5 w-32 bg-gradient-to-r from-transparent via-amber-500 to-transparent"></div>
          <div className="w-3 h-3 bg-amber-600 rounded-full mx-4"></div>
          <div className="h-0.5 w-32 bg-gradient-to-r from-transparent via-amber-500 to-transparent"></div>
        </div>

        {/* Título */}
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-center mb-4" style={{ color: '#A67C52' }}>
          Descubre ...
        </h2>

        {/* Línea decorativa debajo del título */}
        <div className="flex justify-center mb-8">
          <div className="h-1 w-32 rounded-full" style={{ backgroundColor: '#A67C52' }}></div>
        </div>

        {/* Subtítulo/Descripción */}
        <p className="text-center text-gray-600 text-lg sm:text-xl mb-12 max-w-3xl mx-auto">
          Ven y explora las maravillas de México, el país anfitrión de la hackathon.
        </p>

        {/* Contenedor del video */}
        <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8">
          <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
            <iframe
              className="absolute top-0 left-0 w-full h-full rounded-2xl"
              src="https://www.youtube.com/embed/3Rob_ellUyU?si=YjO3hXSFM_bXypAw"
              title="Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;