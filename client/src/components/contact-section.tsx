import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { insertContactSchema } from "@shared/schema";
import type { InsertContact } from "@shared/schema";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function ContactSection() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<InsertContact>({
    resolver: zodResolver(insertContactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      message: "",
    },
  });

  const onSubmit = (data: InsertContact) => {
    setIsSubmitting(true);
    
    // Criar mensagem formatada para o WhatsApp
    const whatsappMessage = 
`Olá! Gostaria de solicitar um orçamento:

*Nome:* ${data.name}
*Telefone:* ${data.phone}
*E-mail:* ${data.email}
*Empresa:* ${data.company || 'Não informado'}

*Mensagem:*
${data.message}

Aguardo retorno!`;

    // Número do WhatsApp da A1 Engenharia (formato: 5531999591842)
    const whatsappNumber = "5531999591842";
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    // Abrir WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Mostrar mensagem de sucesso
    toast({
      title: "Redirecionando para o WhatsApp!",
      description: "Você será direcionado para conversar conosco diretamente.",
    });
    
    // Limpar formulário
    form.reset();
    setIsSubmitting(false);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Telefone",
      details: ["(31) 99959-1842 (WhatsApp)", "Atendimento especializado"]
    },
    {
      icon: Mail,
      title: "E-mail",
      details: ["contato@a1engenharia.com.br", "CNPJ: 46.184.928/0001-74"]
    },
    {
      icon: MapPin,
      title: "Endereço",
      details: ["Rua Lisio Barreto, 447, AP 212", "Araguaia, Belo Horizonte - MG"]
    },
    {
      icon: Clock,
      title: "Horário de Atendimento",
      details: ["Segunda à Sexta: 8h às 18h", "Sábado: 8h às 12h"]
    }
  ];

  return (
    <section id="contato" className="pt-32 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6" data-testid="contact-title">
            Pronto Para Melhorar a Segurança da Sua Empresa?
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto" data-testid="contact-subtitle">
            Entre em contato conosco e descubra como podemos proteger seus colaboradores e otimizar seus processos industriais.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8" data-testid="contact-form-title">
              Fale Conosco
            </h3>
            
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="contact-form">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name" className="block text-sm font-medium text-gray-900 mb-2">
                    Nome Completo
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Seu nome completo"
                    {...form.register("name")}
                    className="w-full"
                    data-testid="input-name"
                  />
                  {form.formState.errors.name && (
                    <p className="text-destructive text-sm mt-1" data-testid="error-name">
                      {form.formState.errors.name.message}
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="phone" className="block text-sm font-medium text-gray-900 mb-2">
                    Telefone
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="(11) 99999-9999"
                    {...form.register("phone")}
                    className="w-full"
                    data-testid="input-phone"
                  />
                  {form.formState.errors.phone && (
                    <p className="text-destructive text-sm mt-1" data-testid="error-phone">
                      {form.formState.errors.phone.message}
                    </p>
                  )}
                </div>
              </div>
              
              <div>
                <Label htmlFor="email" className="block text-sm font-medium text-gray-900 mb-2">
                  E-mail
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  {...form.register("email")}
                  className="w-full"
                  data-testid="input-email"
                />
                {form.formState.errors.email && (
                  <p className="text-destructive text-sm mt-1" data-testid="error-email">
                    {form.formState.errors.email.message}
                  </p>
                )}
              </div>
              
              <div>
                <Label htmlFor="company" className="block text-sm font-medium text-gray-900 mb-2">
                  Empresa
                </Label>
                <Input
                  id="company"
                  type="text"
                  placeholder="Nome da sua empresa"
                  {...form.register("company")}
                  className="w-full"
                  data-testid="input-company"
                />
              </div>
              
              <div>
                <Label htmlFor="message" className="block text-sm font-medium text-gray-900 mb-2">
                  Mensagem
                </Label>
                <Textarea
                  id="message"
                  rows={4}
                  placeholder="Descreva seu projeto ou necessidade..."
                  {...form.register("message")}
                  className="w-full"
                  data-testid="input-message"
                />
                {form.formState.errors.message && (
                  <p className="text-destructive text-sm mt-1" data-testid="error-message">
                    {form.formState.errors.message.message}
                  </p>
                )}
              </div>
              
              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-700 transition-colors shadow-lg flex items-center justify-center"
                data-testid="contact-submit-button"
              >
                <svg className="mr-2 w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.382"/>
                </svg>
                {isSubmitting ? "Redirecionando..." : "Conversar no WhatsApp"}
              </Button>
            </form>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8" data-testid="contact-info-title">
              Informações de Contato
            </h3>
            
            <div className="space-y-6">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <div key={index} className="flex items-start space-x-4" data-testid={`contact-info-${index}`}>
                    <div className="bg-yellow-100 w-12 h-12 rounded-lg flex items-center justify-center">
                      <Icon className="w-5 h-5 text-yellow-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1" data-testid={`contact-info-title-${index}`}>
                        {info.title}
                      </h4>
                      {info.details.map((detail, detailIndex) => (
                        <p key={detailIndex} className="text-gray-600" data-testid={`contact-info-detail-${index}-${detailIndex}`}>
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
            
            <img 
              src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
              alt="Engenheiros usando capacetes de segurança analisando projetos em canteiro de obras" 
              className="rounded-xl shadow-lg w-full h-auto mt-8"
              data-testid="contact-consultation-image"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
