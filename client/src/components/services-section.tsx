import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { staticServices } from "@/data/staticData";
import type { Service } from "@shared/schema";

export default function ServicesSection() {
  const services = staticServices;
  const isLoading = false;

  const scrollToContact = () => {
    const element = document.getElementById('contato');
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

  if (isLoading) {
    return (
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-card rounded-xl p-8 border border-border animate-pulse">
                <div className="w-full h-48 bg-muted rounded-lg mb-4"></div>
                <div className="w-16 h-16 bg-muted rounded-lg mb-4"></div>
                <div className="h-6 bg-muted rounded mb-4"></div>
                <div className="h-20 bg-muted rounded mb-6"></div>
                <div className="space-y-2 mb-6">
                  <div className="h-4 bg-muted rounded"></div>
                  <div className="h-4 bg-muted rounded"></div>
                  <div className="h-4 bg-muted rounded"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section id="servicos" className="pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6" data-testid="services-title">
              Nossos Serviços
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto" data-testid="services-subtitle">
              Oferecemos soluções completas em três áreas principais, com expertise técnica e conformidade regulatória total.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {(services as Service[])?.map((service: Service, index: number) => (
              <div 
                key={service.id} 
                className="service-card-hover bg-card rounded-xl p-8 border border-border"
                data-testid={`service-card-${index}`}
              >
                <div className="mb-6">
                  {service.imageUrl && (
                    <img 
                      src={service.imageUrl} 
                      alt={service.title} 
                      className="w-full h-48 object-cover rounded-lg mb-4"
                      data-testid={`service-image-${index}`}
                    />
                  )}
                  <div className="bg-yellow-100 w-16 h-16 rounded-lg flex items-center justify-center mb-4">
                    <i className={`${service.icon} text-2xl text-yellow-700`}></i>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4" data-testid={`service-title-${index}`}>
                  {service.title}
                </h3>
                <p className="text-gray-700 mb-6 leading-relaxed" data-testid={`service-description-${index}`}>
                  {service.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {service.details.slice(0, 3).map((detail, detailIndex) => (
                    <li 
                      key={detailIndex} 
                      className="flex items-center text-sm text-gray-600"
                      data-testid={`service-detail-${index}-${detailIndex}`}
                    >
                      <i className="fas fa-check text-yellow-600 mr-3"></i>
                      {detail}
                    </li>
                  ))}
                </ul>
                <Button 
                  variant="ghost" 
                  onClick={scrollToContact}
                  className="inline-flex items-center text-yellow-600 font-semibold hover:text-yellow-700 transition-colors p-0"
                  data-testid={`service-cta-${index}`}
                >
                  Saiba Mais <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
          
          {/* Professional Credentials - Enhanced */}
          <div className="mt-20">
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-12 border-2 border-yellow-200 shadow-xl">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-yellow-600 rounded-full mb-6">
                  <i className="fas fa-user-tie text-white text-2xl"></i>
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2" data-testid="credentials-title">
                  Responsável Técnico
                </h3>
                <div className="w-24 h-1 bg-yellow-600 mx-auto mb-6"></div>
              </div>
              
              <div className="text-center mb-8">
                <h4 className="text-2xl font-bold text-gray-900 mb-3" data-testid="engineer-name">
                  Andreson Marques
                </h4>
                <p className="text-lg text-gray-700 font-medium" data-testid="engineer-credentials">
                  Engenheiro Mecânico e Engenheiro de Segurança do Trabalho
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
                <div className="text-center bg-white rounded-xl p-6 shadow-md">
                  <div className="w-16 h-16 bg-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="fas fa-certificate text-white text-xl"></i>
                  </div>
                  <div className="text-3xl font-bold text-yellow-600 mb-2" data-testid="crea-status">CREA</div>
                  <div className="text-sm font-medium text-gray-600">Registrado</div>
                </div>
                
                <div className="text-center bg-white rounded-xl p-6 shadow-md">
                  <div className="w-16 h-16 bg-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="fas fa-calendar-alt text-white text-xl"></i>
                  </div>
                  <div className="text-3xl font-bold text-yellow-600 mb-2" data-testid="experience-years">15+</div>
                  <div className="text-sm font-medium text-gray-600">Anos de Experiência</div>
                </div>
                
                <div className="text-center bg-white rounded-xl p-6 shadow-md">
                  <div className="w-16 h-16 bg-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="fas fa-project-diagram text-white text-xl"></i>
                  </div>
                  <div className="text-3xl font-bold text-yellow-600 mb-2" data-testid="projects-completed">500+</div>
                  <div className="text-sm font-medium text-gray-600">Projetos Concluídos</div>
                </div>
              </div>
              
              <div className="text-center mt-8">
                <p className="text-gray-700 font-medium">
                  Expertise reconhecida em projetos estruturais e segurança do trabalho
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Services Section */}
      <section className="py-20 bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6" data-testid="detailed-services-title">
              Áreas de Especialização
            </h2>
          </div>
          
          <div className="space-y-16">
            {/* Safety Consulting */}
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6" data-testid="safety-consulting-title">
                  Consultoria em Segurança do Trabalho
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <i className="fas fa-cogs text-yellow-600 mt-1"></i>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1" data-testid="machine-training-title">
                        Treinamento de Operação de Máquinas
                      </h4>
                      <p className="text-gray-600 text-sm" data-testid="machine-training-description">
                        Conformidade com NR 11 e NR 12, incluindo procedimentos de operação segura e manutenção preventiva.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <i className="fas fa-mountain text-yellow-600 mt-1"></i>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1" data-testid="height-work-title">
                        Trabalho em Altura (NR 35)
                      </h4>
                      <p className="text-gray-600 text-sm" data-testid="height-work-description">
                        Treinamentos certificados, análise de risco e implementação de sistemas de proteção contra quedas.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <i className="fas fa-exclamation-triangle text-yellow-600 mt-1"></i>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1" data-testid="confined-space-title">
                        Espaço Confinado (NR 33)
                      </h4>
                      <p className="text-gray-600 text-sm" data-testid="confined-space-description">
                        Procedimentos de entrada, monitoramento atmosférico e treinamento especializado para ambientes confinados.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1621905251918-48416bd8575a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                  alt="Trabalhadores da construção usando capacetes e equipamentos de segurança" 
                  className="rounded-xl shadow-lg w-full h-auto"
                  data-testid="safety-consulting-image"
                />
              </div>
            </div>
            
            {/* Protection Projects */}
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="lg:order-last">
                <h3 className="text-2xl font-bold text-gray-900 mb-6" data-testid="protection-projects-title">
                  Projetos de Proteção e Adequação
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <i className="fas fa-rope-way text-yellow-600 mt-1"></i>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1" data-testid="lifeline-title">
                        Linha de Vida e Proteção Coletiva
                      </h4>
                      <p className="text-gray-600 text-sm" data-testid="lifeline-description">
                        Projeto completo com memorial de cálculo, ART e instalação de sistemas de proteção contra quedas.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <i className="fas fa-tools text-yellow-600 mt-1"></i>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1" data-testid="machine-adaptation-title">
                        Adequação de Máquinas (NR 12)
                      </h4>
                      <p className="text-gray-600 text-sm" data-testid="machine-adaptation-description">
                        Análise de risco HRN, instalação de dispositivos de segurança e adequação à NBR 12100.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <i className="fas fa-user-shield text-yellow-600 mt-1"></i>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1" data-testid="spiq-title">
                        Sistema de Proteção Individual
                      </h4>
                      <p className="text-gray-600 text-sm" data-testid="spiq-description">
                        Projeto e implementação de SPIQ (Sistema de Proteção Individual contra Quedas) personalizado.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                  alt="Maquinário industrial com sistemas de segurança" 
                  className="rounded-xl shadow-lg w-full h-auto"
                  data-testid="protection-projects-image"
                />
              </div>
            </div>
            
            {/* Structural Engineering */}
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6" data-testid="structural-engineering-title">
                  Engenharia Estrutural e Mecânica
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <i className="fas fa-building text-yellow-600 mt-1"></i>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1" data-testid="structural-projects-title">
                        Projetos Estruturais
                      </h4>
                      <p className="text-gray-600 text-sm" data-testid="structural-projects-description">
                        Dimensionamento completo de estruturas metálicas e de madeira com memorial de cálculo detalhado.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <i className="fas fa-calculator text-yellow-600 mt-1"></i>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1" data-testid="calculation-memorial-title">
                        Memorial de Cálculo
                      </h4>
                      <p className="text-gray-600 text-sm" data-testid="calculation-memorial-description">
                        Documentação técnica completa com análise estrutural, cargas e verificação de segurança.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <i className="fas fa-wrench text-yellow-600 mt-1"></i>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1" data-testid="mechanical-projects-title">
                        Projetos Mecânicos
                      </h4>
                      <p className="text-gray-600 text-sm" data-testid="mechanical-projects-description">
                        Desenvolvimento de soluções mecânicas customizadas e adequações técnicas para ambientes industriais.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <img 
                  src="/3D_structural_steel_analysis_126b0d20.png" 
                  alt="Análise estrutural 3D de estrutura metálica com visualização de tensões e compressões" 
                  className="rounded-xl shadow-lg w-full h-auto"
                  data-testid="structural-engineering-image"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
