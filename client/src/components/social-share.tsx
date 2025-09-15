import { useState, useEffect } from "react";
import { Share2, Facebook, Twitter, Linkedin, MessageCircle, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SocialShareProps {
  title?: string;
  description?: string;
  url?: string;
  image?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export default function SocialShare({ 
  title = "A1 Engenharia e Segurança Ocupacional",
  description = "Consultoria especializada em Segurança do Trabalho, Engenharia Mecânica e Projetos Estruturais",
  url,
  image,
  className = "",
  size = "md"
}: SocialShareProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [shareUrl, setShareUrl] = useState("");

  useEffect(() => {
    setShareUrl(url || window.location.href);
  }, [url]);

  const shareText = `${title} - ${description}`;

  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-5 h-5", 
    lg: "w-6 h-6"
  };

  const buttonSizes = {
    sm: "sm",
    md: "sm",
    lg: "default"
  };

  const handleShare = (platform: string) => {
    let shareLink = '';
    
    switch (platform) {
      case 'facebook':
        shareLink = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareText)}`;
        break;
      case 'twitter':
        shareLink = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
        break;
      case 'linkedin':
        shareLink = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(title)}&summary=${encodeURIComponent(description)}`;
        break;
      case 'whatsapp':
        shareLink = `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`;
        break;
      case 'email':
        shareLink = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(shareText + '\n\n' + shareUrl)}`;
        break;
    }

    if (shareLink) {
      window.open(shareLink, '_blank', 'width=600,height=400');
    }
    setIsOpen(false);
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: description,
          url: shareUrl,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    }
    setIsOpen(false);
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.log('Error copying:', err);
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.social-share-dropdown')) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('click', handleClickOutside);
    }

    return () => document.removeEventListener('click', handleClickOutside);
  }, [isOpen]);

  return (
    <div className={`relative social-share-dropdown ${className}`}>
      <Button
        variant="outline"
        size={buttonSizes[size] as any}
        onClick={() => setIsOpen(!isOpen)}
        className="bg-white/90 hover:bg-white border-gray-300 hover:border-yellow-400 transition-all duration-200"
      >
        <Share2 className={sizeClasses[size]} />
        {size === 'lg' && <span className="ml-2">Compartilhar</span>}
      </Button>
      
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-xl border border-gray-200 p-2 min-w-[180px] z-50 animate-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col gap-1">
            {typeof navigator !== 'undefined' && 'share' in navigator && navigator.share && typeof navigator.share === 'function' && (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleNativeShare}
                  className="justify-start hover:bg-gray-50"
                >
                  <Share2 className="w-4 h-4 mr-3 text-gray-600" />
                  Compartilhar
                </Button>
                <div className="border-b border-gray-100 my-1" />
              </>
            )}
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleShare('facebook')}
              className="justify-start hover:bg-blue-50"
            >
              <Facebook className="w-4 h-4 mr-3 text-blue-600" />
              Facebook
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleShare('twitter')}
              className="justify-start hover:bg-blue-50"
            >
              <Twitter className="w-4 h-4 mr-3 text-blue-400" />
              Twitter
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleShare('linkedin')}
              className="justify-start hover:bg-blue-50"
            >
              <Linkedin className="w-4 h-4 mr-3 text-blue-700" />
              LinkedIn
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleShare('whatsapp')}
              className="justify-start hover:bg-green-50"
            >
              <MessageCircle className="w-4 h-4 mr-3 text-green-600" />
              WhatsApp
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleShare('email')}
              className="justify-start hover:bg-gray-50"
            >
              <svg className="w-4 h-4 mr-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              E-mail
            </Button>
            
            <div className="border-b border-gray-100 my-1" />
            
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCopyUrl}
              className="justify-start hover:bg-gray-50"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 mr-3 text-green-600" />
                  Copiado!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 mr-3 text-gray-600" />
                  Copiar Link
                </>
              )}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}