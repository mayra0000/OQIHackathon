import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Inicio', href: '/', type: 'route' },
    { name: 'Evento', href: '#evento', type: 'anchor' },
    { name: 'Requisitos', href: '#requisitos', type: 'anchor' },
    { name: 'Fotos', href: '#fotos', type: 'anchor' },
    { name: 'Equipos', href: '#equipos', type: 'anchor' },
    { name: 'Cronograma', href: '#cronograma', type: 'anchor' },
    { name: 'Comité', href: '/comite', type: 'route' },
    { name: 'Colaboradores', href: '#colaboradores', type: 'anchor' },
  ];

  return (
    <nav className="fixed w-full top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <img 
              src="/sponsors/hack-logo.png" 
              alt="Hackathon Logo" 
              className="h-10 w-auto"
            />
          </div>

          {/* Desktop Menu - Centrado */}
          <div className="hidden lg:flex items-center justify-center flex-1 space-x-6">
            {navLinks.map((link) => (
              link.type === 'route' ? (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-gray-700 hover:text-primary transition-colors duration-200 font-medium text-sm"
                >
                  {link.name}
                </Link>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-700 hover:text-primary transition-colors duration-200 font-medium text-sm"
                >
                  {link.name}
                </a>
              )
            ))}
          </div>

          {/* Botón de registro - Desktop */}
          <div className="hidden lg:block">
            <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium">
              Registrarse
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-primary focus:outline-none"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navLinks.map((link) => (
              link.type === 'route' ? (
                <Link
                  key={link.name}
                  to={link.href}
                  className="block px-3 py-2 text-gray-700 hover:text-primary hover:bg-gray-50 rounded-md font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  className="block px-3 py-2 text-gray-700 hover:text-primary hover:bg-gray-50 rounded-md font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              )
            ))}
            <button className="w-full mt-2 bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium">
              Registrarse
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;