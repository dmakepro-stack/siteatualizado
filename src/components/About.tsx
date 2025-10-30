import { Target, Eye, Heart } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: <Target className="w-12 h-12" />,
      title: 'Missão',
      description: 'Criar soluções digitais inovadoras que impulsionem o crescimento e a eficiência dos nossos clientes.',
    },
    {
      icon: <Eye className="w-12 h-12" />,
      title: 'Visão',
      description: 'Ser referência nacional em desenvolvimento de software personalizado e de alta performance.',
    },
    {
      icon: <Heart className="w-12 h-12" />,
      title: 'Valores',
      description: 'Inovação, transparência, qualidade e comprometimento com resultados reais.',
    },
  ];

  return (
    <section id="about" className="py-24 bg-[#F5F5F5]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4">
            Quem Somos
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-6"></div>
          <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            A <span className="font-bold text-gold">DMarke</span> é uma empresa especializada em soluções digitais sob medida,
            oferecendo desde sites institucionais até sistemas de gestão financeira, CRMs e plataformas SaaS completas.
          </p>
          <p className="text-xl text-gray-700 max-w-4xl mx-auto mt-4 leading-relaxed">
            Nosso objetivo é transformar tecnologia em <span className="font-bold text-gold">resultado real</span> para empresas de todos os tamanhos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          {values.map((value, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 duration-300"
            >
              <div className="text-gold mb-4">{value.icon}</div>
              <h3 className="text-2xl font-bold text-dark mb-4">{value.title}</h3>
              <p className="text-gray-700 leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
