import { Button } from "@/components/ui/button";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 100; // Ajustado para header fixo
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="hero-pattern gradient-bg pt-32 pb-20 lg:pt-40 lg:pb-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="fade-in">
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6" data-testid="hero-title">
              Soluções Completas em <span className="text-yellow-600">Engenharia</span> e <span className="text-yellow-600">Segurança</span>
            </h1>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed" data-testid="hero-subtitle">
              Consultoria, projetos e treinamentos especializados para empresas de médio e grande porte. 
              Protegemos vidas e otimizamos processos industriais com qualidade técnica e segurança.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={() => scrollToSection('contato')}
                className="bg-yellow-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-700 transition-colors shadow-lg"
                data-testid="hero-primary-cta"
              >
                Solicite seu Orçamento
              </Button>
              <Button 
                variant="outline"
                onClick={() => scrollToSection('servicos')}
                className="border-2 border-gray-800 text-gray-800 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-800 hover:text-white transition-colors"
                data-testid="hero-secondary-cta"
              >
                Nossos Serviços
              </Button>
            </div>
          </div>
          
          <div className="lg:order-last">
            <img 
              src="/Professional_engineers_at_work_53f948a1.png" 
              alt="Engenheiros profissionais trabalhando com equipamentos de segurança em ambiente industrial" 
              className="rounded-xl shadow-2xl w-full h-auto"
              data-testid="hero-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
