import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FloatingCTA() {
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

  return (
    <div className="lg:hidden fixed bottom-4 right-4 z-40">
      <Button
        onClick={scrollToContact}
        size="icon"
        className="bg-primary text-primary-foreground w-14 h-14 rounded-full shadow-lg hover:bg-primary/90 transition-colors"
        data-testid="floating-cta-button"
      >
        <MessageCircle className="w-6 h-6" />
      </Button>
    </div>
  );
}
