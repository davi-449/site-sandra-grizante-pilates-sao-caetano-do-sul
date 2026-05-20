import About from '../components/About';
import Features from '../components/Features';

const AboutPage = () => {
  return (
    <div className="pt-10">
      <section className="bg-sage-50 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Sobre Nós</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Conheça a história por trás do studio e nossa filosofia de trabalho.</p>
        </div>
      </section>
      <About />
      <Features />
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-8">Nossa Missão</h2>
            <p className="text-xl text-gray-600 leading-relaxed italic">
              "Proporcionar saúde e bem-estar através do método Pilates original, promovendo o equilíbrio entre corpo e mente com excelência técnica e atendimento humanizado."
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
