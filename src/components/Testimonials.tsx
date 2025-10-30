import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Lucas Andrade',
      role: 'CEO',
      company: 'Carmotors',
      text: 'A DMarke entregou nosso sistema no prazo e com qualidade excepcional! O sistema de gestão financeira revolucionou nossa forma de trabalhar.',
      avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=200',
    },
    {
      name: 'Fernanda Lima',
      role: 'Diretora de Tecnologia',
      company: 'TechGroup',
      text: 'A parceria com a DMarke elevou o nível do nosso CRM. A equipe é extremamente profissional e sempre disponível para ajudar.',
      avatar: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=200',
    },
    {
      name: 'Ricardo Santos',
      role: 'Fundador',
      company: 'DigitalHub',
      text: 'Excelente trabalho! Nossa plataforma SaaS foi desenvolvida com tecnologia de ponta e está gerando resultados incríveis para nossos clientes.',
      avatar: 'https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=200',
    },
    {
      name: 'Marina Costa',
      role: 'CEO',
      company: 'Fashion Store',
      text: 'O e-commerce desenvolvido pela DMarke superou todas as expectativas. As vendas aumentaram 150% após o lançamento!',
      avatar: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=200',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4">
            O Que Nossos Clientes Dizem
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-6"></div>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Depoimentos reais de empresas que confiaram na DMarke
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="bg-gradient-to-br from-light to-white p-12 rounded-2xl shadow-2xl relative">
            <Quote className="absolute top-8 left-8 w-12 h-12 text-gold opacity-20" />

            <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
              <img
                src={testimonials[currentIndex].avatar}
                alt={testimonials[currentIndex].name}
                className="w-24 h-24 rounded-full object-cover border-4 border-gold shadow-lg"
              />
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-bold text-dark">{testimonials[currentIndex].name}</h3>
                <p className="text-gold font-semibold">{testimonials[currentIndex].role}</p>
                <p className="text-gray-600">{testimonials[currentIndex].company}</p>
              </div>
            </div>

            <p className="text-xl text-gray-700 leading-relaxed italic mb-8">
              "{testimonials[currentIndex].text}"
            </p>

            <div className="flex justify-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentIndex ? 'bg-gold w-8' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>

          <button
            onClick={goToPrevious}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white p-3 rounded-full shadow-lg hover:bg-gold hover:text-white transition-all transform hover:scale-110"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white p-3 rounded-full shadow-lg hover:bg-gold hover:text-white transition-all transform hover:scale-110"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
}
