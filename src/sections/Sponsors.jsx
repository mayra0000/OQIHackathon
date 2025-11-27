const Sponsors = () => {
  const organizers = [
    {
      name: " Benemerita Universidad Autónoma de Puebla",
      logo: "/sponsors/buap2-logo.png",
      url: "https://buap.mx"
    },
    {
      name: "Open Quantum Institute",
      logo: "/sponsors/oqi-logo.png",
      url: "https://openquantuminstitute.org"
    }
  ];

  const mainSponsors = [
    {
      name: "Microsoft",
      logo: "/sponsors/microsoft-logo.png",
      url: "https://microsoft.com"
    },
    {
      name: "Gobierno del Estado de Puebla 2024-2030",
      logo: "/sponsors/gob-logo.png",
      url: "https://www.puebla.gob.mx/"
    }
  ];

  const collaborators = [
    {
      name: "Antel",
      logo: "/sponsors/antel-logo.png",
      url: "https://antel.com.uy"
    },
    {
      name: "IEEE Quantum",
      logo: "/sponsors/ieee-quantum-logo.png",
      url: "https://quantum.ieee.org"
    },
    {
      name: "QBRAID",
      logo: "/sponsors/qbraid-logo.png",
      url: "#"
    }
  ];

  const others = [
    {
      name: "RIPAISC",
      logo: "/sponsors/ripaisc-logo.png",
      url: "#"
    },
    {
      name: "Centro Latinoamericano de Estudios en Informática",
      logo: "/sponsors/clei-logo.png",
      url: "#"
    },
    {
      name: "Agencia Nacional de Investigación e Innovación",
      logo: "/sponsors/anii-logo.png",
      url: "https://anii.org.uy"
    },
    {
      name: "UNESCO",
      logo: "/sponsors/unesco-logo.png",
      url: "https://unesco.org"
    },
    {
      name: "IEE Region 9",
      logo: "/sponsors/ieee-region9-logo.png",
      url: "https://ieee.org"
    },
    {
      name: "Internacional Year of Quantum Science and Technology",
      logo: "/sponsors/quantum-logo.png",
      url: "https://iyqst.org"
    }
  ];
  

  return (
    <section id="colaboradores" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Título principal */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark mb-4">
            Nuestros colaboradores
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Este hackathon es posible gracias a la colaboración de organizaciones líderes en
            computación cuántica, investigación climática y educación tecnológica.
          </p>
        </div>

        {/* Organizado por */}
        <div className="mb-20">
          <div className="text-center mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-dark mb-2">
              Organizado por
            </h3>
            <div className="h-1 w-20 bg-purple-500 mx-auto"></div>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-12">
            {organizers.map((org, index) => (
              <a
                key={index}
                href={org.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <div className="w-48 h-32 flex items-center justify-center p-4 transition-all duration-300">
                  <img
                    src={org.logo}
                    alt={org.name}
                    className="max-w-full max-h-full object-contain filter grayscale group-hover:grayscale-0 transition-all transform hover:scale-150 duration-300"
                  />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Auspiciantes */}
        <div className="mb-20">
          <div className="text-center mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-dark mb-2">
              Auspiciantes
            </h3>
            <div className="h-1 w-20 bg-blue-500 mx-auto"></div>
          </div>

          <div className="flex justify-center items-center gap-12">
            {mainSponsors.map((sponsor, index) => (
              <a
                key={index}
                href={sponsor.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <div className="w-64 h-40 flex items-center justify-center p-6 transition-all duration-300">
                  <img
                    src={sponsor.logo}
                    alt={sponsor.name}
                    className="max-w-full max-h-full object-contain filter grayscale group-hover:grayscale-0 transition-all transform hover:scale-150 duration-300"
                  />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Colaboradores */}
        <div className="mb-20">
          <div className="text-center mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-dark mb-2">
              Colaboradores
            </h3>
            <div className="h-1 w-20 bg-green-500 mx-auto"></div>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-12">
            {collaborators.map((collab, index) => (
              <a
                key={index}
                href={collab.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <div className="w-40 h-28 flex items-center justify-center p-4 transition-all duration-300">
                  <img
                    src={collab.logo}
                    alt={collab.name}
                    className="max-w-full max-h-full object-contain filter grayscale group-hover:grayscale-0 transition-all transform hover:scale-150 duration-300"
                  />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/*  Otros */}
        <div>
          <div className="text-center mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-dark mb-2">
              Apoyan
            </h3>
            <div className="h-1 w-20 bg-red-500 mx-auto"></div>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-12">
            {others.map((other, index) => (
              <a
                key={index}
                href={other.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <div className="w-40 h-28 flex items-center justify-center p-4 transition-all duration-300">
                  <img
                    src={other.logo}
                    alt={other.name}
                    className="max-w-full max-h-full object-contain filter grayscale group-hover:grayscale-0 transition-all transform hover:scale-150 duration-300"
                  />
                </div>
              </a>
            ))}
          </div>
        </div>


      </div>
    </section>
  );
}
export default Sponsors;