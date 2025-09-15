import { Star, User } from "lucide-react";
import { staticTestimonials } from "@/data/staticData";
import type { Testimonial } from "@shared/schema";

export default function TestimonialsSection() {
  const testimonials = staticTestimonials;
  const isLoading = false;

  if (isLoading) {
    return (
      <section className="py-20 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="h-10 bg-muted rounded mx-auto max-w-md mb-6 animate-pulse"></div>
            <div className="h-6 bg-muted rounded mx-auto max-w-2xl animate-pulse"></div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-card p-8 rounded-xl border border-border animate-pulse">
                <div className="flex items-center mb-4">
                  <div className="flex space-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <div key={star} className="w-4 h-4 bg-muted rounded"></div>
                    ))}
                  </div>
                </div>
                <div className="h-24 bg-muted rounded mb-6"></div>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-muted rounded-full mr-4"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-muted rounded w-24"></div>
                    <div className="h-3 bg-muted rounded w-32"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="avaliacoes" className="pt-32 pb-20 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6" data-testid="testimonials-title">
            O Que Nossos Clientes Dizem
          </h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto" data-testid="testimonials-subtitle">
            Empresas que confiam na A1 Engenharia para suas necessidades de segurança e engenharia.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials && Array.isArray(testimonials) ? testimonials.map((testimonial: Testimonial, index: number) => (
            <div 
              key={testimonial.id} 
              className="bg-card p-8 rounded-xl border border-border"
              data-testid={`testimonial-${index}`}
            >
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-600" data-testid={`testimonial-rating-${index}`}>
                  {[...Array(5)].map((_, starIndex) => (
                    <Star 
                      key={starIndex} 
                      className={`w-4 h-4 ${starIndex < testimonial.rating ? 'fill-current' : 'stroke-current opacity-30'}`} 
                    />
                  ))}
                </div>
              </div>
              <blockquote className="text-gray-700 mb-6 leading-relaxed" data-testid={`testimonial-comment-${index}`}>
                "{testimonial.comment}"
              </blockquote>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mr-4">
                  <User className="w-6 h-6 text-yellow-700" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900" data-testid={`testimonial-name-${index}`}>
                    {testimonial.clientName}
                  </div>
                  <div className="text-sm text-gray-600" data-testid={`testimonial-position-${index}`}>
                    {testimonial.position && `${testimonial.position} - `}{testimonial.company}
                  </div>
                </div>
              </div>
            </div>
          )) : (
            <div className="col-span-3 text-center text-gray-500">Nenhum depoimento encontrado</div>
          )}
        </div>
      </div>
    </section>
  );
}
