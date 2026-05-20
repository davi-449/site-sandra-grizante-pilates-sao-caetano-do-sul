const Modalities = () => {
  const modalities = [
    {
      title: "Pilates Studio (Aparelhos)",
      description: "Prática realizada em aparelhos como Reformer, Cadillac, Chair e Barrel. A resistência das molas auxilia ou desafia o movimento.",
      image: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Pilates Solo (Mat Pilates)",
      description: "Exercícios realizados no solo utilizando o próprio peso do corpo e acessórios como bolas, faixas e anéis mágicos.",
      image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Pilates para Gestantes",
      description: "Foco no fortalecimento do assoalho pélvico, melhora da postura e alívio de dores comuns durante a gestação.",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Pilates Terceira Idade",
      description: "Foco na autonomia, equilíbrio e fortalecimento muscular para garantir mais qualidade de vida na melhor idade.",
      image: "https://images.unsplash.com/photo-1571019613531-fbeaeb790845?auto=format&fit=crop&q=80&w=600"
    }
  ];

  return (
    <section id="modalidades" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sage-500 font-bold uppercase tracking-widest text-sm mb-4 block">O que oferecemos</span>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Modalidades de Pilates</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">Escolha a prática que melhor se adapta ao seu momento e objetivos.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {modalities.map((item, index) => (
            <div key={index} className="flex flex-col md:flex-row bg-sage-50 rounded-3xl overflow-hidden group hover:shadow-lg transition-all">
              <div className="md:w-1/2 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 min-h-[250px]"
                />
              </div>
              <div className="md:w-1/2 p-8 flex flex-col justify-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{item.description}</p>
                <a 
                  href="https://wa.me/5511993407937" 
                  className="text-sage-600 font-bold inline-flex items-center gap-2 hover:text-sage-700"
                >
                  Saber mais
                  <span className="text-xl">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Modalities;
