import { ShieldCheck, UserCheck, Heart, Sparkles } from 'lucide-react';

const Features = () => {
  const differentials = [
    {
      icon: <UserCheck className="text-sage-500" size={32} />,
      title: "Atendimento Personalizado",
      description: "Aulas focadas na sua necessidade específica, garantindo que cada movimento seja executado corretamente."
    },
    {
      icon: <ShieldCheck className="text-sage-500" size={32} />,
      title: "Instrutora Certificada",
      description: "Profissional com vasta experiência e especialização técnica no método original e contemporâneo."
    },
    {
      icon: <Heart className="text-sage-500" size={32} />,
      title: "Ambiente Acolhedor",
      description: "Studio climatizado, limpo e planejado para proporcionar o máximo de conforto e concentração."
    },
    {
      icon: <Sparkles className="text-sage-500" size={32} />,
      title: "Equipamentos de Ponta",
      description: "Utilizamos equipamentos modernos e higienizados que permitem uma grande variedade de exercícios."
    }
  ];

  return (
    <section className="py-24 bg-sage-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-sage-500 font-bold uppercase tracking-widest text-sm mb-4 block">Diferenciais</span>
        <h2 className="text-4xl font-bold text-gray-900 mb-16">Por que escolher nosso Studio?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {differentials.map((item, index) => (
            <div key={index} className="bg-white p-10 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-sage-100 group">
              <div className="mb-6 inline-block p-4 bg-sage-50 rounded-2xl group-hover:bg-sage-500 group-hover:text-white transition-colors duration-300">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
