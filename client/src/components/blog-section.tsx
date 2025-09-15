import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { staticPosts } from "@/data/staticData";
import type { Post } from "@shared/schema";

export default function BlogSection() {
  const posts = staticPosts;
  const isLoading = false;

  if (isLoading) {
    return (
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="h-10 bg-muted rounded mx-auto max-w-md mb-6 animate-pulse"></div>
            <div className="h-6 bg-muted rounded mx-auto max-w-2xl animate-pulse"></div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <article key={i} className="bg-card rounded-xl overflow-hidden border border-border animate-pulse">
                <div className="w-full h-48 bg-muted"></div>
                <div className="p-6 space-y-4">
                  <div className="h-4 bg-muted rounded w-24"></div>
                  <div className="h-6 bg-muted rounded"></div>
                  <div className="h-16 bg-muted rounded"></div>
                  <div className="h-4 bg-muted rounded w-20"></div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="blog" className="pt-32 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6" data-testid="blog-title">
            Blog & Insights
          </h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto" data-testid="blog-subtitle">
            Fique atualizado com as últimas tendências em segurança do trabalho e engenharia industrial.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts && Array.isArray(posts) ? posts.slice(0, 3).map((post: Post, index: number) => (
            <article 
              key={post.id} 
              className="bg-card rounded-xl overflow-hidden border border-border hover:shadow-lg transition-shadow"
              data-testid={`blog-post-${index}`}
            >
              {post.imageUrl && (
                <img 
                  src={post.imageUrl} 
                  alt={post.title} 
                  className="w-full h-48 object-cover"
                  data-testid={`blog-post-image-${index}`}
                  loading="lazy"
                />
              )}
              <div className="p-6">
                <div className="text-yellow-600 text-sm font-semibold mb-2" data-testid={`blog-post-date-${index}`}>
                  {new Date(post.publishedAt || post.createdAt || new Date()).toLocaleDateString('pt-BR', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric'
                  })}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3" data-testid={`blog-post-title-${index}`}>
                  {post.title}
                </h3>
                <p className="text-gray-700 text-sm mb-4" data-testid={`blog-post-excerpt-${index}`}>
                  {post.excerpt}
                </p>
                <Button 
                  variant="ghost" 
                  className="inline-flex items-center text-yellow-600 font-semibold hover:text-yellow-700 transition-colors p-0"
                  data-testid={`blog-post-link-${index}`}
                >
                  Leia Mais <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </article>
          )) : (
            <div className="col-span-3 text-center text-gray-500">Nenhum post encontrado</div>
          )}
        </div>
      </div>
    </section>
  );
}
