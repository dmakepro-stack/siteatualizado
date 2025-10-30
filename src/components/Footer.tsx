import { Instagram, Linkedin, Github, Heart } from 'lucide-react';

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { label: 'Início', id: 'hero' },
    { label: 'Sobre', id: 'about' },
    { label: 'Serviços', id: 'services' },
    { label: 'Portfólio', id: 'portfolio' },
    { label: 'Contato', id: 'contact' },
  ];

  const socialLinks = [
    { icon: <Instagram size={20} />, url: '#', label: 'Instagram' },
    { icon: <Linkedin size={20} />, url: '#', label: 'LinkedIn' },
    { icon: <Github size={20} />, url: '#', label: 'GitHub' },
  ];

  return (
    <footer className="bg-dark text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <img
                src="/dmarke-logo.svg"
                alt="DMarke Logo"
                className="h-8 w-auto drop-shadow-[0_2px_6px_rgba(212,175,55,0.4)]"
              />
            </div>
            <p className="text-gray-400 leading-relaxed max-w-md">
              Transformamos ideias em soluções digitais de alto impacto. Especialistas em desenvolvimento de sites, sistemas e aplicativos personalizados.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-400 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Redes Sociais</h3>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-800 p-3 rounded-lg hover:bg-gold transition-all transform hover:scale-110"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © 2025 DMarke — Todos os direitos reservados.
          </p>
          <p className="text-gray-400 text-sm flex items-center gap-2">
            Feito com <Heart size={16} className="text-gold fill-current" /> pela equipe DMarke
          </p>
        </div>
      </div>
    </footer>
  );
}
