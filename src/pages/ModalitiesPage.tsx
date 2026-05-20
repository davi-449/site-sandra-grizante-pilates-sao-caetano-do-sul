import Modalities from '../components/Modalities';
import Benefits from '../components/Benefits';

const ModalitiesPage = () => {
  return (
    <div className="pt-10">
      <section className="bg-sage-50 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Modalidades</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Oferecemos diferentes formas de praticar o Pilates, sempre focadas no seu objetivo.</p>
        </div>
      </section>
      <Modalities />
      <Benefits />
    </div>
  );
};

export default ModalitiesPage;
