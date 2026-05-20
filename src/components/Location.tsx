import { MapPin, Phone, Clock } from 'lucide-react';

const Location = () => {
  return (
    <section className="py-24 bg-sage-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-sage-500 font-bold uppercase tracking-widest text-sm mb-4 block">Onde estamos</span>
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Venha nos visitar</h2>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-xl shadow-sm border border-sage-100">
                  <MapPin className="text-sage-500" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">Endereço</h3>
                  <p className="text-gray-600">Rua Exemplo, 123 - Bairro<br />São Caetano do Sul - SP, 09500-000</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-xl shadow-sm border border-sage-100">
                  <Phone className="text-sage-500" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">Telefone</h3>
                  <p className="text-gray-600">(11) 99340-7937</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-xl shadow-sm border border-sage-100">
                  <Clock className="text-sage-500" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">Horário de Atendimento</h3>
                  <p className="text-gray-600">Segunda a Sexta: 07h às 21h<br />Sábado: 08h às 12h</p>
                </div>
              </div>
            </div>
            
            <div className="mt-10">
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sage-600 font-bold hover:underline"
              >
                Ver no Google Maps
                <span>↗</span>
              </a>
            </div>
          </div>
          
          <div className="h-[450px] bg-gray-200 rounded-3xl overflow-hidden shadow-xl border-8 border-white">
            {/* Placeholder for Map - In a real project we would use a library or iframe */}
            <div className="w-full h-full bg-sage-100 flex items-center justify-center relative">
              <img 
                src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&q=80&w=1200" 
                className="absolute inset-0 w-full h-full object-cover opacity-30 grayscale"
                alt="Mapa"
              />
              <div className="relative z-10 text-center p-8">
                <MapPin className="text-sage-500 mx-auto mb-4" size={48} />
                <p className="text-sage-900 font-bold text-xl">Mapa Interativo</p>
                <p className="text-sage-600">São Caetano do Sul, SP</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
