import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const menuItems = [
    { label: 'Início', id: 'hero' },
    { label: 'Sobre', id: 'about' },
    { label: 'Serviços', id: 'services' },
    { label: 'Portfólio', id: 'portfolio' },
    { label: 'Métricas', id: 'metrics' },
    { label: 'Feedbacks', id: 'testimonials' },
    { label: 'Contato', id: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => scrollToSection('hero')}>
            <img
              src="/dmarke-logo.svg"
              alt="DMarke Logo"
              className={`h-10 w-auto transition-all ${
                isScrolled
                  ? 'drop-shadow-[0_2px_4px_rgba(212,175,55,0.3)]'
                  : 'drop-shadow-[0_2px_8px_rgba(212,175,55,0.6)] drop-shadow-[0_0_12px_rgba(212,175,55,0.4)]'
              }`}
            />
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`font-medium transition-colors ${
                  isScrolled
                    ? 'text-dark hover:text-gold'
                    : 'text-white hover:text-gold'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-gold text-navy px-6 py-2 rounded-lg font-semibold hover:bg-gold-light transition-all transform hover:scale-105"
            >
              Solicitar Orçamento
            </button>
          </nav>

          <button
            className={`md:hidden ${isScrolled ? 'text-dark' : 'text-white'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col space-y-4 bg-white rounded-lg shadow-lg p-6">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-dark hover:text-gold font-medium text-left transition-colors"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-gold text-navy px-6 py-2 rounded-lg font-semibold hover:bg-gold-light transition-all"
            >
              Solicitar Orçamento
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
