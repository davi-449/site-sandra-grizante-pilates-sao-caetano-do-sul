import { useState } from 'react';
import { Send } from 'lucide-react';

const ContactForm = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulação de envio
    alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
    setFormState({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-sage-50 rounded-[2rem] overflow-hidden shadow-2xl flex flex-col md:flex-row">
          <div className="md:w-1/3 bg-sage-500 p-12 text-white flex flex-col justify-between">
            <div>
              <h3 className="text-3xl font-bold mb-6">Mande uma mensagem</h3>
              <p className="text-sage-100 leading-relaxed">
                Tire suas dúvidas ou agende sua aula experimental. Estamos ansiosos para te receber em nosso studio.
              </p>
            </div>
            
            <div className="mt-12 md:mt-0">
              <p className="text-sm uppercase tracking-widest text-sage-200 font-bold mb-2">Resposta rápida</p>
              <p className="text-xl font-bold">Geralmente respondemos em até 2 horas.</p>
            </div>
          </div>
          
          <div className="md:w-2/3 p-12 bg-white">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-2 uppercase">Nome Completo</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 rounded-xl border border-sage-100 bg-sage-50 focus:outline-none focus:ring-2 focus:ring-sage-500 transition-all"
                    placeholder="Seu nome"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-bold text-gray-700 mb-2 uppercase">WhatsApp / Telefone</label>
                  <input
                    type="tel"
                    id="phone"
                    className="w-full px-4 py-3 rounded-xl border border-sage-100 bg-sage-50 focus:outline-none focus:ring-2 focus:ring-sage-500 transition-all"
                    placeholder="(11) 99999-9999"
                    required
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2 uppercase">E-mail</label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 rounded-xl border border-sage-100 bg-sage-50 focus:outline-none focus:ring-2 focus:ring-sage-500 transition-all"
                  placeholder="seu@email.com"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-2 uppercase">Como podemos ajudar?</label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-sage-100 bg-sage-50 focus:outline-none focus:ring-2 focus:ring-sage-500 transition-all"
                  placeholder="Conte-nos um pouco sobre seus objetivos..."
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="w-full bg-sage-500 hover:bg-sage-600 text-white font-bold py-4 rounded-xl transition-all transform hover:scale-[1.02] flex items-center justify-center gap-3 shadow-lg shadow-sage-100"
              >
                Enviar Mensagem
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
