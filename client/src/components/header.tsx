import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import logoHorizontal from "@assets/Photoroom-20250905_120416_1757085356546.png";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    
    if (element) {
      const headerOffset = 120; // Espaço para header fixo
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-sm border-b border-border fixed w-full z-50 top-0">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <Link href="/">
              <img 
                src={logoHorizontal} 
                alt="A1 Engenharia e Segurança Ocupacional" 
                className="h-24 w-auto cursor-pointer"
              />
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('home')} 
              className="text-gray-800 hover:text-yellow-600 transition-colors font-medium"
              data-testid="nav-home"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('sobre')} 
              className="text-gray-800 hover:text-yellow-600 transition-colors font-medium"
              data-testid="nav-about"
            >
              Sobre Nós
            </button>
            <button 
              onClick={() => scrollToSection('servicos')} 
              className="text-gray-800 hover:text-yellow-600 transition-colors font-medium"
              data-testid="nav-services"
            >
              Serviços
            </button>
            <button 
              onClick={() => scrollToSection('galeria')} 
              className="text-gray-800 hover:text-yellow-600 transition-colors font-medium"
              data-testid="nav-gallery"
            >
              Galeria
            </button>
            <button 
              onClick={() => scrollToSection('blog')} 
              className="text-gray-800 hover:text-yellow-600 transition-colors font-medium"
              data-testid="nav-blog"
            >
              Blog
            </button>
            <button 
              onClick={() => scrollToSection('avaliacoes')} 
              className="text-gray-800 hover:text-yellow-600 transition-colors font-medium"
              data-testid="nav-testimonials"
            >
              Avaliações
            </button>
            <button 
              onClick={() => scrollToSection('contato')} 
              className="text-gray-800 hover:text-yellow-600 transition-colors font-medium"
              data-testid="nav-contact"
            >
              Contato
            </button>
          </div>
          
          {/* CTA Button */}
          <div className="hidden lg:block">
            <Button 
              onClick={() => scrollToSection('contato')}
              className="bg-yellow-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-yellow-700 transition-colors shadow-md"
              data-testid="header-cta-button"
            >
              Solicite um Orçamento
            </Button>
          </div>
          
          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="mobile-menu-toggle"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        
        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border" data-testid="mobile-menu">
            <div className="flex flex-col space-y-4">
              <button 
                onClick={() => scrollToSection('home')} 
                className="text-left text-gray-800 hover:text-yellow-600 transition-colors font-medium"
                data-testid="mobile-nav-home"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('sobre')} 
                className="text-left text-gray-800 hover:text-yellow-600 transition-colors font-medium"
                data-testid="mobile-nav-about"
              >
                Sobre Nós
              </button>
              <button 
                onClick={() => scrollToSection('servicos')} 
                className="text-left text-gray-800 hover:text-yellow-600 transition-colors font-medium"
                data-testid="mobile-nav-services"
              >
                Serviços
              </button>
              <button 
                onClick={() => scrollToSection('galeria')} 
                className="text-left text-gray-800 hover:text-yellow-600 transition-colors font-medium"
                data-testid="mobile-nav-gallery"
              >
                Galeria
              </button>
              <button 
                onClick={() => scrollToSection('blog')} 
                className="text-left text-gray-800 hover:text-yellow-600 transition-colors font-medium"
                data-testid="mobile-nav-blog"
              >
                Blog
              </button>
              <button 
                onClick={() => scrollToSection('avaliacoes')} 
                className="text-left text-gray-800 hover:text-yellow-600 transition-colors font-medium"
                data-testid="mobile-nav-testimonials"
              >
                Avaliações
              </button>
              <button 
                onClick={() => scrollToSection('contato')} 
                className="text-left text-gray-800 hover:text-yellow-600 transition-colors font-medium"
                data-testid="mobile-nav-contact"
              >
                Contato
              </button>
              <Button 
                onClick={() => scrollToSection('contato')}
                className="bg-yellow-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-yellow-700 transition-colors w-full mt-4 shadow-md"
                data-testid="mobile-cta-button"
              >
                Solicite um Orçamento
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
