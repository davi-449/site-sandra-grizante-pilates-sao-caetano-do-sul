import { ArrowRight, Star } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-sage-50 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-sage-100 text-sage-700 px-4 py-2 rounded-full text-sm font-semibold mb-6 animate-fade-in">
            <Star className="fill-sage-500 text-sage-500" size={16} />
            <span>Avaliação 5 estrelas de 37 clientes</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight mb-8">
            Encontre o equilíbrio entre <span className="text-sage-500">corpo e mente</span> através do Pilates.
          </h1>
          
          <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-2xl">
            Atendimento personalizado em São Caetano do Sul. Melhore sua postura, flexibilidade e qualidade de vida com o método Pilates original.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="https://wa.me/5511993407937"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-sage-500 hover:bg-sage-600 text-white px-10 py-5 rounded-full font-bold text-lg transition-all transform hover:scale-105 flex items-center justify-center gap-3 shadow-lg shadow-sage-200"
            >
              Agendar Aula Experimental
              <ArrowRight size={20} />
            </a>
            <a
              href="#modalidades"
              className="bg-white border-2 border-sage-200 text-sage-600 hover:bg-sage-50 px-10 py-5 rounded-full font-bold text-lg transition-all flex items-center justify-center"
            >
              Ver Modalidades
            </a>
          </div>
        </div>
      </div>
      
      {/* Visual elements */}
      <div className="absolute right-0 top-0 bottom-0 w-1/3 hidden lg:block">
        <img 
          src="https://images.unsplash.com/photo-1518611012118-296072bb58c4?auto=format&fit=crop&q=80&w=800" 
          alt="Mulher praticando pilates no reforme" 
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-sage-50 via-transparent to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
