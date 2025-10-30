import { ExternalLink } from 'lucide-react';

export default function Portfolio() {
  const projects = [
    {
      title: 'ENEM Prime 2025',
      client: 'Plataforma Educacional',
      description: 'Plataforma completa de preparação para o ENEM com material didático, simulados e acompanhamento de desempenho.',
      image: 'https://images.pexels.com/photos/1370295/pexels-photo-1370295.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['React', 'Vite', 'Supabase'],
      url: 'https://enemprime.netlify.app',
    },
    {
      title: 'Magnata Winery',
      client: 'Site de Vinícola Premium',
      description: 'Website de luxo para vinícola boutique com catálogo de produtos, história da marca e sistema de e-commerce integrado.',
      image: 'https://images.pexels.com/photos/1407846/pexels-photo-1407846.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['Next.js', 'TypeScript', 'Tailwind'],
      url: 'https://magnata-winery-lfzz.bolt.host',
    },
    {
      title: 'Sistema de Gestão de Empréstimos',
      client: 'Aplicativo Financeiro',
      description: 'Sistema completo de gerenciamento de empréstimos com controle de parcelas, relatórios e dashboard analítico.',
      image: 'https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['React', 'Supabase', 'Analytics'],
      url: 'https://loan-management-syst-yivt.bolt.host',
    },
  ];

  return (
    <section id="portfolio" className="py-24 bg-light">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4">
            Nosso Portfólio
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-6"></div>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Projetos que transformaram negócios e geraram resultados reais
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
              onClick={() => window.open(project.url, '_blank')}
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent opacity-60"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white text-sm font-semibold">{project.client}</p>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-dark mb-3 group-hover:text-gold transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="bg-gold bg-opacity-10 text-gold-dark px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <button className="flex items-center gap-2 text-gold font-semibold group-hover:gap-3 transition-all">
                  Ver detalhes <ExternalLink size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
