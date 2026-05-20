const About = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=800" 
                alt="Sandra Grizante Pilates Studio" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-sage-500 text-white p-8 rounded-2xl shadow-xl hidden md:block">
              <p className="text-4xl font-bold mb-1">10+</p>
              <p className="text-sage-100 font-medium uppercase tracking-wider text-sm">Anos de Experiência</p>
            </div>
          </div>
          
          <div>
            <span className="text-sage-500 font-bold uppercase tracking-widest text-sm mb-4 block">Sobre o Estúdio</span>
            <h2 className="text-4xl font-bold text-gray-900 mb-8 leading-tight">
              Excelência e cuidado em cada movimento.
            </h2>
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
              <p>
                O Studio Sandra Grizante Pilates nasceu do desejo de oferecer um ambiente acolhedor e profissional para quem busca saúde e bem-estar em São Caetano do Sul.
              </p>
              <p>
                Acreditamos que o Pilates é para todos. Nosso foco é o atendimento individualizado, respeitando os limites e objetivos de cada aluno, seja para reabilitação, condicionamento físico ou melhora da postura.
              </p>
              <p>
                Com equipamentos modernos e uma instrutora dedicada, proporcionamos uma experiência completa do método Pilates, integrando corpo e mente para resultados duradouros.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-2 gap-6">
              <div className="border-l-4 border-sage-500 pl-4">
                <p className="font-bold text-gray-900 italic">"A saúde é o primeiro dever da vida."</p>
                <p className="text-sage-500 text-sm mt-1">— Joseph Pilates</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
