import { Shield, Award, Lightbulb, Handshake } from "lucide-react";

export default function AboutSection() {
  const values = [
    {
      icon: Shield,
      title: "Segurança em primeiro lugar",
      description: "A integridade das pessoas está no centro de tudo o que fazemos"
    },
    {
      icon: Award,
      title: "Qualidade técnica",
      description: "Entregamos projetos com precisão, sempre alinhados às normas e melhores práticas"
    },
    {
      icon: Lightbulb,
      title: "Inovação",
      description: "Buscamos constantemente soluções modernas e eficazes para nossos clientes"
    },
    {
      icon: Handshake,
      title: "Comprometimento",
      description: "Atuamos com responsabilidade, ética e foco em resultados"
    }
  ];

  return (
    <section id="sobre" className="pt-32 pb-20 bg-secondary/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6" data-testid="about-title">
            Quem Somos
          </h2>
          <p className="text-xl text-gray-700 max-w-4xl mx-auto" data-testid="about-subtitle">
            Desde 2016, a A1 Engenharia e Segurança Ocupacional oferece soluções técnicas especializadas em sistemas de proteção contra quedas em altura, atendendo diversos setores com inovação e qualidade.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Equipe profissional de engenharia em reunião" 
              className="rounded-xl shadow-lg w-full h-auto"
              data-testid="about-image"
            />
          </div>
          
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6" data-testid="about-mission-title">
              Nossa História e Missão
            </h3>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed" data-testid="about-history-text">
              A história da A1 Engenharia teve início em 2016, com o propósito de atender à crescente demanda do setor da construção civil por soluções técnicas voltadas ao dimensionamento de Linhas de Vida e demais sistemas de proteção contra quedas em altura.
            </p>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Evoluímos e expandimos nosso conhecimento técnico, permitindo atuar em outros segmentos como mineração, transporte, varejo e condomínios residenciais. Hoje, contamos com um portfólio diversificado e constantemente atualizado.
            </p>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed font-semibold" data-testid="about-mission-text">
              <strong>Missão:</strong> Proteger vidas por meio de soluções técnicas inteligentes e eficazes em engenharia de segurança, promovendo ambientes de trabalho mais seguros, eficientes e alinhados às normas vigentes.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div 
                    key={index} 
                    className="text-center p-6 bg-card rounded-lg border"
                    data-testid={`value-card-${index}`}
                  >
                    <Icon className="w-8 h-8 text-yellow-600 mb-4 mx-auto" />
                    <h4 className="font-semibold text-gray-900 mb-2" data-testid={`value-title-${index}`}>
                      {value.title}
                    </h4>
                    <p className="text-sm text-gray-600" data-testid={`value-description-${index}`}>
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
