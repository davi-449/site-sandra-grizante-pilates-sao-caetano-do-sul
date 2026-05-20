import { Link } from 'react-router-dom';
import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-sage-900 text-sage-50 pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-2xl font-bold text-white mb-6 block">
              Sandra Grizante <span className="block text-sm font-light text-sage-300 tracking-[0.2em] uppercase">Pilates</span>
            </Link>
            <p className="text-sage-300 leading-relaxed mb-6">
              Transformando vidas através do movimento consciente e do equilíbrio entre corpo e mente. Atendimento personalizado em São Caetano do Sul.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-sage-800 p-2 rounded-full hover:bg-sage-700 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="bg-sage-800 p-2 rounded-full hover:bg-sage-700 transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6">Links Rápidos</h3>
            <ul className="space-y-4">
              <li><Link to="/" className="text-sage-300 hover:text-white transition-colors">Início</Link></li>
              <li><Link to="/sobre" className="text-sage-300 hover:text-white transition-colors">Sobre o Estúdio</Link></li>
              <li><Link to="/modalidades" className="text-sage-300 hover:text-white transition-colors">Modalidades</Link></li>
              <li><Link to="/contato" className="text-sage-300 hover:text-white transition-colors">Contato</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6">Modalidades</h3>
            <ul className="space-y-4 text-sage-300">
              <li>Pilates Solo (Mat)</li>
              <li>Pilates em Equipamentos</li>
              <li>Pilates para Gestantes</li>
              <li>Reabilitação Física</li>
              <li>Pilates para Terceira Idade</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6">Contato</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-sage-400 shrink-0" size={20} />
                <span className="text-sage-300">Rua Exemplo, 123 - Bairro<br />São Caetano do Sul - SP</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-sage-400 shrink-0" size={20} />
                <a href="tel:11993407937" className="text-sage-300 hover:text-white transition-colors">(11) 99340-7937</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-sage-400 shrink-0" size={20} />
                <a href="mailto:contato@sandragrizante.com.br" className="text-sage-300 hover:text-white transition-colors">contato@sandragrizante.com.br</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-sage-800 pt-8 text-center text-sage-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Sandra Grizante Pilates. Todos os direitos reservados. Desenvolvido por DavidCode.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
