import { useEffect, useState } from "react";

// Generate sample client company logos (representing major Brazilian companies that would use engineering services)
import epoLogo from "@assets/generated_images/EPO_original_logo.png";
import phvLogo from "@assets/generated_images/PHV_Engenharia_corporate_logo_57752ef6.png";
import valeLogo from "@assets/generated_images/Vale_SA_authentic_logo_207a23a0.png";
import terrabelLogo from "@assets/generated_images/Terrabel_engineering_company_logo_d0f80151.png";
import sesiLogo from "@assets/generated_images/SESI_official_Brazil_logo_01e5a34c.png";
import sadaLogo from "@assets/generated_images/SADA_Group_official_logo_5691c237.png";
import agmarLogo from "@assets/generated_images/Agmar_luxury_construction_logo_df29743a.png";
import caparaoLogo from "@assets/generated_images/Caparaó_luxury_construction_logo_8c1d877a.png";
import mipLogo from "@assets/generated_images/MIP_Engenharia_industrial_logo_af6e40d8.png";
import lumaLogo from "@assets/generated_images/LUMA_Engenharia_modern_logo_66b0462e.png";
import proDomoLogo from "@assets/generated_images/PRO_DOMO_construction_logo_4d6aab7c.png";

const clients = [
  {
    id: 1,
    name: "EPO Engenharia",
    logo: epoLogo,
    category: "Engenharia e Construção"
  },
  {
    id: 2,
    name: "PHV Engenharia",
    logo: phvLogo,
    category: "Incorporação Imobiliária"
  },
  {
    id: 3,
    name: "Vale",
    logo: valeLogo,
    category: "Mineração"
  },
  {
    id: 4,
    name: "Terrabel",
    logo: terrabelLogo,
    category: "Empreendimentos"
  },
  {
    id: 5,
    name: "SESI",
    logo: sesiLogo,
    category: "Serviço Social da Indústria"
  },
  {
    id: 6,
    name: "SADA",
    logo: sadaLogo,
    category: "Grupo Logístico"
  },
  {
    id: 7,
    name: "Agmar Engenharia",
    logo: agmarLogo,
    category: "Construtora - Empreendimentos Residenciais"
  },
  {
    id: 8,
    name: "Construtora Caparaó",
    logo: caparaoLogo,
    category: "67 Anos - Construção Civil"
  },
  {
    id: 9,
    name: "MIP Engenharia",
    logo: mipLogo,
    category: "60+ Anos - Projetos Industriais"
  },
  {
    id: 10,
    name: "LUMA Engenharia",
    logo: lumaLogo,
    category: "25 Anos - Arquitetura e Engenharia"
  },
  {
    id: 11,
    name: "PRO DOMO Construtora",
    logo: proDomoLogo,
    category: "Empreendimentos Residenciais BH"
  }
];

export default function ClientsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  // Auto-scroll effect (aumentado para 6 segundos para melhor performance)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % Math.ceil(clients.length / 8));
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  // Intersection observer otimizado para melhor performance
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.05, rootMargin: '50px' } // Carrega mais cedo
    );

    const section = document.getElementById('clients');
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  const displayedClients = clients.slice(currentIndex * 8, currentIndex * 8 + 8);
  while (displayedClients.length < 8) {
    displayedClients.push(...clients.slice(0, 8 - displayedClients.length));
  }

  return (
    <section id="clients" className="py-16 bg-white border-t border-gray-100">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className={`text-center mb-12 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Empresas que <span className="text-yellow-600">Confiam</span> em Nós
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Orgulhamos-nos de trabalhar com empresas líderes em diversos setores industriais
          </p>
        </div>

        {/* Clients Grid */}
        <div className={`transition-all duration-1000 delay-300 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6 items-center">
            {displayedClients.map((client, index) => (
              <div
                key={`${client.id}-${index}`}
                className="group relative bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-yellow-300 transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="flex flex-col items-center text-center">
                  <img
                    src={client.logo}
                    alt={client.name}
                    className="w-full max-w-[140px] h-20 object-contain mb-3 transition-all duration-300"
                    loading="lazy"
                  />
                  <h3 className="font-semibold text-gray-800 text-sm mb-1">
                    {client.name}
                  </h3>
                  <p className="text-xs text-gray-500">
                    {client.category}
                  </p>
                </div>
                
                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-yellow-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none" />
              </div>
            ))}
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {Array.from({ length: Math.ceil(clients.length / 4) }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentIndex === index 
                    ? 'bg-yellow-600 scale-110' 
                    : 'bg-gray-300 hover:bg-yellow-400'
                }`}
                aria-label={`Ver grupo ${index + 1} de clientes`}
              />
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className={`mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 transition-all duration-1000 delay-500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="text-center">
            <div className="text-3xl font-bold text-yellow-600 mb-2">50+</div>
            <div className="text-gray-600 font-medium">Projetos Realizados</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-yellow-600 mb-2">100%</div>
            <div className="text-gray-600 font-medium">Conformidade NR</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-yellow-600 mb-2">24/7</div>
            <div className="text-gray-600 font-medium">Suporte Técnico</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-yellow-600 mb-2">5★</div>
            <div className="text-gray-600 font-medium">Avaliação Média</div>
          </div>
        </div>
      </div>
    </section>
  );
}