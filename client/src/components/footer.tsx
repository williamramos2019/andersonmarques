import { Facebook, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.offsetTop;
      const offsetPosition = elementPosition - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const quickLinks = [
    { label: "Home", sectionId: "home" },
    { label: "Sobre Nós", sectionId: "sobre" },
    { label: "Serviços", sectionId: "servicos" },
    { label: "Blog", sectionId: "blog" },
    { label: "Contato", sectionId: "contato" }
  ];

  const services = [
    { label: "Segurança do Trabalho", sectionId: "servicos" },
    { label: "Projetos de Segurança", sectionId: "servicos" },
    { label: "Engenharia Estrutural", sectionId: "servicos" },
    { label: "Consultoria Técnica", sectionId: "servicos" }
  ];

  const socialLinks = [
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Facebook, href: "#", label: "Facebook" }
  ];

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div data-testid="footer-brand">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-yellow-600 text-white w-12 h-12 rounded-lg flex items-center justify-center font-bold text-xl shadow-md">
                A1
              </div>
              <div>
                <div className="font-bold text-lg text-white" data-testid="footer-brand-name">
                  A1 ENGENHARIA
                </div>
                <div className="text-xs text-gray-300 uppercase tracking-wide font-medium" data-testid="footer-brand-tagline">
                  Segurança Ocupacional
                </div>
              </div>
            </div>
            <p className="text-gray-300 mb-6" data-testid="footer-brand-description">
              Soluções completas em engenharia e segurança do trabalho para empresas de médio e grande porte.
            </p>
          </div>
          
          <div data-testid="footer-quick-links">
            <h4 className="font-semibold text-white mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button 
                    onClick={() => scrollToSection(link.sectionId)}
                    className="text-gray-300 hover:text-yellow-400 transition-colors text-left"
                    data-testid={`footer-link-${index}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          <div data-testid="footer-services">
            <h4 className="font-semibold text-white mb-4">Serviços</h4>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  <button 
                    onClick={() => scrollToSection(service.sectionId)}
                    className="text-gray-300 hover:text-yellow-400 transition-colors text-left"
                    data-testid={`footer-service-${index}`}
                  >
                    {service.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          <div data-testid="footer-contact">
            <h4 className="font-semibold text-white mb-4">Contato</h4>
            <div className="space-y-3">
              <div className="flex items-center">
                <i className="fas fa-phone text-yellow-400 mr-3"></i>
                <span className="text-gray-300" data-testid="footer-phone">
                  (31) 99959-1842 (WhatsApp)
                </span>
              </div>
              <div className="flex items-center">
                <i className="fas fa-envelope text-yellow-400 mr-3"></i>
                <span className="text-gray-300" data-testid="footer-email">
                  contato@a1engenharia.com.br
                </span>
              </div>
              <div className="flex items-center">
                <i className="fas fa-map-marker-alt text-yellow-400 mr-3"></i>
                <span className="text-gray-300" data-testid="footer-location">
                  Belo Horizonte - MG
                </span>
              </div>
              <div className="flex items-center">
                <i className="fas fa-globe-americas text-yellow-400 mr-3"></i>
                <span className="text-gray-300" data-testid="footer-coverage">
                  Atendimento em todo o Brasil
                </span>
              </div>
            </div>
            
            <div className="flex space-x-4 mt-6" data-testid="footer-social">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a 
                    key={index}
                    href={social.href} 
                    className="bg-gray-700 w-10 h-10 rounded-lg flex items-center justify-center hover:bg-yellow-600 transition-colors"
                    aria-label={social.label}
                    data-testid={`footer-social-${index}`}
                  >
                    <Icon className="w-5 h-5 text-gray-300" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300 text-sm mb-4 md:mb-0" data-testid="footer-copyright">
              © 2025 A1 Engenharia & Segurança Ocupacional. Todos os direitos reservados.
            </p>
            <p className="text-gray-400 text-xs" data-testid="footer-engineer-credit">
              Andreson Marques – Eng. Mecânico e Eng. Segurança do Trabalho
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
