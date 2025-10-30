import { useState, useEffect, useRef } from 'react';
import { Briefcase, Users, Award, Calendar } from 'lucide-react';

export default function Metrics() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const metrics = [
    {
      icon: <Briefcase className="w-12 h-12" />,
      value: 120,
      label: 'Projetos Entregues',
      suffix: '+',
    },
    {
      icon: <Users className="w-12 h-12" />,
      value: 80,
      label: 'Clientes Ativos',
      suffix: '+',
    },
    {
      icon: <Award className="w-12 h-12" />,
      value: 98,
      label: 'de Satisfação',
      suffix: '%',
    },
    {
      icon: <Calendar className="w-12 h-12" />,
      value: 5,
      label: 'Anos de Experiência',
      suffix: '+',
    },
  ];

  const AnimatedCounter = ({ end, duration = 2000, suffix = '' }: { end: number; duration?: number; suffix?: string }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      if (!isVisible) return;

      let startTime: number;
      const step = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        setCount(Math.floor(progress * end));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }, [isVisible, end, duration]);

    return (
      <span>
        {count}
        {suffix}
      </span>
    );
  };

  return (
    <section ref={sectionRef} id="metrics" className="py-24 bg-gradient-to-br from-navy to-primary relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC41IiBvcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-20"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Números que Impressionam
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-6"></div>
          <p className="text-xl text-white text-opacity-90 max-w-3xl mx-auto">
            Resultados comprovados que demonstram nossa excelência
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map((metric, index) => (
            <div
              key={index}
              className="bg-white bg-opacity-10 backdrop-blur-lg p-8 rounded-xl text-center hover:bg-opacity-20 transition-all duration-300 transform hover:scale-105 border border-white border-opacity-20"
            >
              <div className="text-white mb-4 flex justify-center">{metric.icon}</div>
              <div className="text-5xl font-bold text-white mb-2">
                <AnimatedCounter end={metric.value} suffix={metric.suffix} />
              </div>
              <p className="text-white text-opacity-90 font-medium">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
