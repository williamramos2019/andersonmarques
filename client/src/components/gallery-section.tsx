import { useState } from "react";
import { X, ExternalLink, Facebook, Twitter, Linkedin, Instagram, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

// Gallery images URLs
const safetyConsulting = "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600";
const industrialTraining = "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600";
const forensicExpertise = "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600";
const fallProtection = "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600";
const riskAssessment = "https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600";
const structuralProject = "https://images.unsplash.com/photo-1503387837-b154d5074bd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600";

interface GalleryItem {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
  tags: string[];
}

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: "Consultoria em Segurança Ocupacional",
    description: "Inspeção e consultoria especializada em segurança do trabalho com foco na prevenção de acidentes",
    image: safetyConsulting,
    category: "safety",
    tags: ["segurança", "consultoria", "prevenção", "NR"]
  },
  {
    id: 2,
    title: "Treinamentos Profissionais",
    description: "Capacitação de trabalhadores para operação segura de equipamentos industriais",
    image: industrialTraining,
    category: "training",
    tags: ["treinamento", "capacitação", "educação", "segurança"]
  },
  {
    id: 3,
    title: "Perícia Técnica Trabalhista",
    description: "Análise técnica especializada para processos judiciais e perícias previdenciárias",
    image: forensicExpertise,
    category: "legal",
    tags: ["perícia", "judicial", "análise", "laudo"]
  },
  {
    id: 4,
    title: "Sistemas de Proteção Contra Quedas",
    description: "Projeto e instalação de linhas de vida e sistemas de ancoragem para trabalho em altura",
    image: fallProtection,
    category: "fall-protection",
    tags: ["altura", "proteção", "linha de vida", "NR35"]
  },
  {
    id: 5,
    title: "Análise de Risco em Máquinas",
    description: "Avaliação de conformidade NR 12 e NBR 12100 com análise detalhada de riscos",
    image: riskAssessment,
    category: "risk-analysis",
    tags: ["NR12", "máquinas", "risco", "adequação"]
  },
  {
    id: 6,
    title: "Projetos Estruturais",
    description: "Engenharia estrutural em aço e madeira com memorial de cálculo detalhado",
    image: structuralProject,
    category: "structural",
    tags: ["estrutural", "aço", "madeira", "projeto"]
  }
];

const ShareButton = ({ item }: { item: GalleryItem }) => {
  const [isOpen, setIsOpen] = useState(false);
  const shareUrl = window.location.href;
  const shareText = `Confira nosso trabalho em ${item.title} - A1 Engenharia e Segurança Ocupacional`;

  const handleShare = (platform: string) => {
    let url = '';
    
    switch (platform) {
      case 'facebook':
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareText)}`;
        break;
      case 'twitter':
        url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
        break;
      case 'linkedin':
        url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
        break;
      case 'whatsapp':
        url = `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`;
        break;
    }

    if (url) {
      window.open(url, '_blank', 'width=600,height=400');
    }
    setIsOpen(false);
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: item.title,
          text: shareText,
          url: shareUrl,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    }
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <Button
        variant="outline"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="bg-white/90 hover:bg-white"
      >
        <Share2 className="w-4 h-4" />
      </Button>
      
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-lg border p-2 min-w-[160px] z-50">
          <div className="flex flex-col gap-1">
            {typeof navigator !== 'undefined' && 'share' in navigator && navigator.share && typeof navigator.share === 'function' && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleNativeShare}
                className="justify-start"
              >
                <Share2 className="w-4 h-4 mr-2" />
                Compartilhar
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleShare('facebook')}
              className="justify-start"
            >
              <Facebook className="w-4 h-4 mr-2 text-blue-600" />
              Facebook
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleShare('twitter')}
              className="justify-start"
            >
              <Twitter className="w-4 h-4 mr-2 text-blue-400" />
              Twitter
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleShare('linkedin')}
              className="justify-start"
            >
              <Linkedin className="w-4 h-4 mr-2 text-blue-700" />
              LinkedIn
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleShare('whatsapp')}
              className="justify-start"
            >
              <svg className="w-4 h-4 mr-2 text-green-600" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.886 3.488"/>
              </svg>
              WhatsApp
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default function GallerySection() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [filter, setFilter] = useState<string>('all');

  const categories = [
    { key: 'all', label: 'Todos os Projetos' },
    { key: 'safety', label: 'Segurança' },
    { key: 'training', label: 'Treinamentos' },
    { key: 'legal', label: 'Perícias' },
    { key: 'fall-protection', label: 'Proteção' },
    { key: 'risk-analysis', label: 'Análise de Risco' },
    { key: 'structural', label: 'Estrutural' }
  ];

  const filteredItems = filter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  return (
    <section id="galeria" className="pt-32 pb-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Galeria de <span className="text-yellow-600">Projetos</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Conheça alguns dos nossos principais trabalhos em engenharia e segurança ocupacional
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(category => (
            <Button
              key={category.key}
              variant={filter === category.key ? "default" : "outline"}
              onClick={() => setFilter(category.key)}
              className={filter === category.key 
                ? "bg-yellow-600 hover:bg-yellow-700 text-white" 
                : "hover:bg-yellow-50 hover:border-yellow-300"
              }
            >
              {category.label}
            </Button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group relative bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 cursor-pointer transform hover:-translate-y-2"
              onClick={() => setSelectedItem(item)}
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Overlay Controls */}
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ShareButton item={item} />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedItem(item);
                    }}
                    className="bg-white/90 hover:bg-white"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {item.description}
                </p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {item.tags.slice(0, 3).map(tag => (
                    <span
                      key={tag}
                      className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden p-0">
            {selectedItem && (
              <>
                <DialogHeader className="p-6 pb-0">
                  <DialogTitle className="text-2xl font-bold">
                    {selectedItem.title}
                  </DialogTitle>
                </DialogHeader>
                
                <div className="p-6">
                  <div className="relative aspect-[16/9] mb-6 rounded-lg overflow-hidden">
                    <img
                      src={selectedItem.image}
                      alt={selectedItem.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex justify-between items-start mb-4">
                    <p className="text-gray-700 text-lg leading-relaxed flex-1">
                      {selectedItem.description}
                    </p>
                    <div className="ml-4">
                      <ShareButton item={selectedItem} />
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {selectedItem.tags.map(tag => (
                      <span
                        key={tag}
                        className="text-sm bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}