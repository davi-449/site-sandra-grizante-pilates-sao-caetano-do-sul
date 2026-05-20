import { CheckCircle2 } from 'lucide-react';

const Benefits = () => {
  const benefits = [
    "Melhora da postura e alinhamento corporal",
    "Aumento da flexibilidade e amplitude de movimento",
    "Fortalecimento muscular global (core)",
    "Alívio de dores nas costas e articulações",
    "Redução do estresse e melhora da concentração",
    "Melhora da respiração e circulação sanguínea",
    "Prevenção de lesões e reabilitação física",
    "Aumento da consciência corporal"
  ];

  return (
    <section className="py-24 bg-sage-gradient">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-sage-500 font-bold uppercase tracking-widest text-sm mb-4 block">Bem-estar</span>
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Benefícios do Método Pilates</h2>
            <p className="text-lg text-gray-600 mb-10">
              O Pilates vai muito além do exercício físico. É um sistema completo que transforma a maneira como você se move e se sente no dia a dia.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="text-sage-500 shrink-0" size={24} />
                  <span className="text-gray-700 font-medium">{benefit}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-12">
              <a
                href="https://wa.me/5511993407937"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-sage-500 hover:bg-sage-600 text-white px-8 py-4 rounded-full font-bold transition-all shadow-md"
              >
                Quero sentir esses benefícios
              </a>
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-square rounded-full overflow-hidden border-[16px] border-white shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800" 
                alt="Prática de Pilates Benefícios" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute top-1/2 -left-8 -translate-y-1/2 bg-white p-6 rounded-2xl shadow-xl hidden xl:block max-w-[200px]">
              <p className="text-sage-500 font-bold text-lg mb-2 text-center">Saúde Integral</p>
              <p className="text-gray-500 text-sm text-center italic">Equilíbrio entre mente, corpo e espírito.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
