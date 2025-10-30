import { Globe, DollarSign, Users, Smartphone } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <Globe className="w-16 h-16" />,
      title: 'Criação de Sites Profissionais',
      description: 'Sites modernos, responsivos e otimizados para conversão, desenvolvidos com as melhores tecnologias do mercado.',
      features: ['Design Responsivo', 'SEO Otimizado', 'Alta Performance'],
    },
    {
      icon: <DollarSign className="w-16 h-16" />,
      title: 'Sistemas de Gestão Financeira',
      description: 'Soluções completas para controle financeiro, com dashboards intuitivos e relatórios detalhados.',
      features: ['Controle Total', 'Relatórios Avançados', 'Integração Bancária'],
    },
    {
      icon: <Users className="w-16 h-16" />,
      title: 'CRMs e Plataformas SaaS',
      description: 'Sistemas de gestão de relacionamento e plataformas SaaS escaláveis e personalizadas.',
      features: ['Automação de Vendas', 'Multi-tenant', 'Escalabilidade'],
    },
    {
      icon: <Smartphone className="w-16 h-16" />,
      title: 'Aplicativos Web e Mobile',
      description: 'Apps nativos e híbridos para iOS e Android, com experiência de usuário impecável.',
      features: ['iOS & Android', 'UX Moderna', 'Integração com APIs'],
    },
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4">
            Nossos Serviços
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-6"></div>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Soluções digitais completas para transformar seu negócio
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-light to-white p-8 rounded-xl border-2 border-gray-200 hover:border-gold transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="text-gold mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-dark mb-4">{service.title}</h3>
              <p className="text-gray-700 mb-6 leading-relaxed">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-gray-600">
                    <div className="w-2 h-2 bg-gold rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
