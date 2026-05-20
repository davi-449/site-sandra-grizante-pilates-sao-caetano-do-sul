import { Quote, Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Maria Silva",
      role: "Aluna há 2 anos",
      content: "O atendimento da Sandra é excepcional. Comecei por causa de dores na lombar e hoje não sinto mais nada. O studio é impecável!",
      stars: 5
    },
    {
      name: "João Pereira",
      role: "Aluno há 1 ano",
      content: "Ambiente muito tranquilo e profissional. As aulas personalizadas fazem toda a diferença na minha rotina estressante.",
      stars: 5
    },
    {
      name: "Ana Costa",
      role: "Aluna há 6 meses",
      content: "Excelente profissional! Muito atenciosa aos detalhes da postura. Recomendo para quem busca qualidade de vida.",
      stars: 5
    }
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sage-500 font-bold uppercase tracking-widest text-sm mb-4 block">Depoimentos</span>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">O que dizem nossos alunos</h2>
          <div className="flex justify-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="text-yellow-400 fill-yellow-400" size={20} />
            ))}
          </div>
          <p className="text-gray-500 mt-2">Média 5/5 baseada em 37 avaliações</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div key={index} className="bg-sage-50 p-10 rounded-3xl relative">
              <Quote className="text-sage-200 absolute top-8 right-8" size={48} />
              <div className="flex gap-1 mb-4">
                {[...Array(t.stars)].map((_, i) => (
                  <Star key={i} className="text-yellow-500 fill-yellow-500" size={14} />
                ))}
              </div>
              <p className="text-gray-700 text-lg leading-relaxed mb-8 italic">"{t.content}"</p>
              <div>
                <p className="font-bold text-gray-900">{t.name}</p>
                <p className="text-sage-500 text-sm">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
