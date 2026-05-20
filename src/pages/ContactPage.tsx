import ContactForm from '../components/ContactForm';
import Location from '../components/Location';

const ContactPage = () => {
  return (
    <div className="pt-10">
      <section className="bg-sage-50 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Contato</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Estamos prontos para tirar suas dúvidas e agendar sua primeira aula.</p>
        </div>
      </section>
      <ContactForm />
      <Location />
    </div>
  );
};

export default ContactPage;
