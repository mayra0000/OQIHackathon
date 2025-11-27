const Committee = () => {
  // Panel de Jueces - nombres que aparecen debajo de la imagen
  const judges = [
    "Alejandro Casco Fernandez", "Rafael Sotelo", "Dardo Goyeneche",
    "Kenny Heritter", "Robert Loredo", "Matt Zanner", "Fernando Gomes de Oliveira", "Gustavo Juárez",
    "Audrey Himmer", "Laura Gatti", "Serina Kaye", "Salvador E. Venegas-Andraca", "Jose Garcia-Alonso"
  ];

  // Comité Ejecutivo - OQI
  const oqiTeam = [
    {
      name: "Audrey Himmer",
      role: "Capacity Building Project Manager",
      institution: "Open Quantum Institute (OQI)",
      image: "/team/audrey-himmer.jpg"
    },
    {
      name: "Martin Gastal",
      role: "Partnership and Engagement Lead CERN",
      institution: "Adviser for MENA region",
      image: "/team/martin-gastal.jpg"
    }
  ];

  // BUAP Team
  const buapTeam = [
    {
      name: "Isabel Pedraza Dominguez",
      role: "CMS-CERN Experiment",
      institution: "BUAP",
      image: "/team/isabel-pedraza.jpg"
    },
    {
      name: "Arturo Fernández Téllez",
      role: "ALICE-CERN Experiment, Director General de Div. Científica",
      institution: "BUAP",
      image: "/team/arturo-fernandez.jpg"
    },
    {
      name: "Ricardo Villegas Tovar",
      role: "Director del Centro de Educación Internacional",
      institution: "BUAP",
      image: "/team/ricardo-villegas.jpg"
    },
    {
      name: "David Pinto Avandaño",
      role: "Dirección de Innovación y Transferencia del Conocimiento",
      institution: "BUAP",
      image: "/team/david-pinto.jpg"
    },
    {
      name: "Luis Enrique Morales Aguilar",
      role: "Facultad de Ciencias de la Electrónica",
      institution: "BUAP",
      image: "/team/luis-morales.jpg"
    }
  ];

  // UNAM Team
  const unamTeam = [
    {
      name: "Jimena Olveres Montiel",
      role: "Centro de Estudios en Computación Avanzada",
      institution: "Facultad de Ingeniería, UNAM",
      image: "/team/jimena-olveres.jpg"
    },
    {
      name: "Boris Escalante Ramírez",
      role: "Centro de Estudios en Computación Avanzada",
      institution: "Facultad de Ingeniería, UNAM",
      image: "/team/boris-escalante.jpg"
    }
  ];

  // CICESE Team
  const siceseTeam = [
    {
      name: "Karina Garay Palmett",
      role: "Departamento de Óptica",
      institution: "CICESE",
      image: "/team/karina-garay.jpg"
    },
    {
      name: "Francisco Domínguez Serna",
      role: "SECIHTI - Departamento de Óptica",
      institution: "CICESE",
      image: "/team/francisco-dominguez.jpg"
    }
  ];

  // UDEM Team
  const udemTeam = [
    {
      name: "Olivia M. Barron Cano",
      role: "Departamento de Computación e Ingeniería Industrial",
      institution: "Escuela de Ingeniería, UDEM",
      image: "/team/olivia-barron.jpg"
    },
    {
      name: "Jorge Christen Gracia",
      role: "Departamento de Computación e Ingeniería Industrial",
      institution: "Escuela de Ingeniería, UDEM",
      image: "/team/jorge-christen.jpg"
    }
  ];

  // Tecnológico de Monterrey & ONU
  const otherMembers = [
    {
      name: "Salvador E. Venegas Andraca",
      role: "Tecnológico de Monterrey",
      institution: "",
      image: "/team/salvador-venegas.jpg"
    },
    {
      name: "Fernando Israel Espinosa Olivera",
      role: "Representante Permanente",
      institution: "Misión Permanente de México en ONU-Ginebra",
      image: "/team/fernando-espinosa.jpg"
    }
  ];

  // Estudiantes Voluntarios
  const studentVolunteers = [
    "Ignacio Viscailuz", "Virginia Cota", "Valentina Penén", "Paolo Portugal", "Joaquín Rodríguez",
    "Martina Burgues", "Carolina Torres", "Blas Melissari", "Martín Blanco", "Ángel Vilar",
    "Lucas González", "Rosario Stoppiello", "Luca Benenati", "Ekaterina Chechina"
  ];

  return (
    <section id="comite" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Título principal */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark mb-4">
            Comité del Hackathon
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Conoce a los jueces y organizadores del Quantum Hackathon LATAM 2025
          </p>
        </div>

        {/* Panel de Jueces */}
        <div className="mb-20">
          <div className="flex items-center justify-center gap-3 mb-8">
            <svg className="w-8 h-8 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/>
              <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9.707 5.707a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
            </svg>
            <h3 className="text-2xl sm:text-3xl font-bold text-dark">Panel de Jueces</h3>
          </div>
          <div className="h-1 w-32 bg-purple-500 mx-auto mb-8"></div>

          {/* Imagen del panel de jueces */}
          <div className="mb-8">
            <img 
              src="/team/judges-panel.jpg" 
              alt="Panel de Jueces" 
              className="w-full max-w-4xl mx-auto rounded-3xl shadow-2xl"
            />
          </div>

          {/* Nombres de los jueces */}
          <div className="bg-white rounded-3xl shadow-lg p-6 max-w-4xl mx-auto">
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-center">
              {judges.map((judge, index) => (
                <span key={index} className="text-gray-700 font-medium">
                  {judge}
                  {index < judges.length - 1 && <span className="ml-6 text-gray-400">·</span>}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Separador */}
        <div className="flex items-center justify-center my-16">
          <div className="h-px w-full max-w-md bg-gray-300"></div>
          <div className="w-2 h-2 bg-gray-400 rounded-full mx-4"></div>
          <div className="h-px w-full max-w-md bg-gray-300"></div>
        </div>

        {/* Equipo Organizador */}
        <div className="mb-20">
          <div className="flex items-center justify-center gap-3 mb-8">
            <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
              <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z"/>
            </svg>
            <h3 className="text-2xl sm:text-3xl font-bold text-dark">Equipo Organizador</h3>
          </div>
          <div className="h-1 w-32 bg-green-500 mx-auto mb-12"></div>

          {/* Open Quantum Institute */}
          <div className="mb-16">
            <h4 className="text-2xl font-bold text-center text-primary mb-8">Open Quantum Institute (OQI)</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
              {oqiTeam.map((member, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div className="w-40 h-40 rounded-full overflow-hidden mb-4 shadow-lg border-4 border-white">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h5 className="text-lg font-bold text-gray-800 text-center">{member.name}</h5>
                  <p className="text-gray-600 text-center text-sm">{member.role}</p>
                  <p className="text-gray-500 text-center text-sm">{member.institution}</p>
                </div>
              ))}
            </div>
          </div>

          {/* BUAP */}
          <div className="mb-16">
            <h4 className="text-2xl font-bold text-center text-primary mb-8">Benemérita Universidad Autónoma de Puebla (BUAP)</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {buapTeam.map((member, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div className="w-40 h-40 rounded-full overflow-hidden mb-4 shadow-lg border-4 border-white">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h5 className="text-lg font-bold text-gray-800 text-center">{member.name}</h5>
                  <p className="text-gray-600 text-center text-sm">{member.role}</p>
                  <p className="text-gray-500 text-center text-sm">{member.institution}</p>
                </div>
              ))}
            </div>
          </div>

          {/* UNAM */}
          <div className="mb-16">
            <h4 className="text-2xl font-bold text-center text-primary mb-8">Universidad Nacional Autónoma de México (UNAM)</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
              {unamTeam.map((member, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div className="w-40 h-40 rounded-full overflow-hidden mb-4 shadow-lg border-4 border-white">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h5 className="text-lg font-bold text-gray-800 text-center">{member.name}</h5>
                  <p className="text-gray-600 text-center text-sm">{member.role}</p>
                  <p className="text-gray-500 text-center text-sm">{member.institution}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CICESE */}
          <div className="mb-16">
            <h4 className="text-2xl font-bold text-center text-primary mb-8">Centro de Investigación Científica y de Educación Superior de Ensenada (CICESE)</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
              {siceseTeam.map((member, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div className="w-40 h-40 rounded-full overflow-hidden mb-4 shadow-lg border-4 border-white">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h5 className="text-lg font-bold text-gray-800 text-center">{member.name}</h5>
                  <p className="text-gray-600 text-center text-sm">{member.role}</p>
                  <p className="text-gray-500 text-center text-sm">{member.institution}</p>
                </div>
              ))}
            </div>
          </div>

          {/* UDEM */}
          <div className="mb-16">
            <h4 className="text-2xl font-bold text-center text-primary mb-8">Universidad de Monterrey (UDEM)</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
              {udemTeam.map((member, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div className="w-40 h-40 rounded-full overflow-hidden mb-4 shadow-lg border-4 border-white">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h5 className="text-lg font-bold text-gray-800 text-center">{member.name}</h5>
                  <p className="text-gray-600 text-center text-sm">{member.role}</p>
                  <p className="text-gray-500 text-center text-sm">{member.institution}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Otros miembros */}
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
              {otherMembers.map((member, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div className="w-40 h-40 rounded-full overflow-hidden mb-4 shadow-lg border-4 border-white">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h5 className="text-lg font-bold text-gray-800 text-center">{member.name}</h5>
                  <p className="text-gray-600 text-center text-sm">{member.role}</p>
                  {member.institution && <p className="text-gray-500 text-center text-sm">{member.institution}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Estudiantes Voluntarios */}
        <div>
          <div className="flex items-center justify-center gap-3 mb-8">
            <svg className="w-8 h-8 text-red-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"/>
            </svg>
            <h3 className="text-2xl sm:text-3xl font-bold text-dark">Estudiantes Voluntarios</h3>
          </div>
          <div className="h-1 w-32 bg-red-500 mx-auto mb-8"></div>

          {/* Imagen de estudiantes voluntarios */}
          <div className="mb-8">
            <img 
              src="/team/student-volunteers.jpg" 
              alt="Estudiantes Voluntarios" 
              className="w-full max-w-4xl mx-auto rounded-3xl shadow-2xl"
            />
          </div>

          {/* Nombres de los voluntarios */}
          <div className="bg-white rounded-3xl shadow-lg p-6 max-w-4xl mx-auto">
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-center">
              {studentVolunteers.map((volunteer, index) => (
                <span key={index} className="text-gray-700 font-medium">
                  {volunteer}
                  {index < studentVolunteers.length - 1 && <span className="ml-6 text-gray-400">·</span>}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Committee;