import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Início', href: '/' },
    { name: 'Sobre', href: '/sobre' },
    { name: 'Modalidades', href: '/modalidades' },
    { name: 'Contato', href: '/contato' },
  ];

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-sage-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-sage-600 tracking-tight">Sandra Grizante</span>
            <span className="text-sm font-medium text-sage-400 uppercase tracking-widest hidden sm:block">Pilates</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="text-gray-600 hover:text-sage-500 font-medium transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <a
              href="https://wa.me/5511993407937"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-sage-500 hover:bg-sage-600 text-white px-6 py-2.5 rounded-full font-semibold transition-all transform hover:scale-105 flex items-center gap-2"
            >
              <Phone size={18} />
              Agendar Aula
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-sage-500 p-2"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-sage-100 animate-in slide-in-from-top duration-300">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="block px-3 py-4 text-base font-medium text-gray-700 hover:text-sage-500 hover:bg-sage-50 rounded-lg"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <a
              href="https://wa.me/5511993407937"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center bg-sage-500 text-white px-6 py-4 rounded-lg font-bold mt-4"
              onClick={() => setIsOpen(false)}
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
