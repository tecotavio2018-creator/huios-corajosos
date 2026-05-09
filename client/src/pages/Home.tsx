import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronRight, Leaf, Shield, Sparkles, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/**
 * Design Philosophy: Warmth & Craftsmanship
 * - Warm terracotta, ochre, and sage palette
 * - Humanistic typography with Lora (display) and Poppins (body)
 * - Natural animations with gentle easing
 * - Artisanal aesthetic with organic shapes and patterns
 */

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const productsRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-sm shadow-md"
            : "bg-transparent"
        }`}
      >
        <div className="container flex items-center justify-between py-4 md:py-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-chart-1 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground hidden sm:inline">
              Artisan Alchemy
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="#products"
              className="text-sm font-medium text-foreground hover:text-accent transition-colors"
            >
              Produtos
            </a>
            <a
              href="#testimonials"
              className="text-sm font-medium text-foreground hover:text-accent transition-colors"
            >
              Depoimentos
            </a>
            <Button
              className="bg-accent hover:bg-chart-2 text-white rounded-full px-6"
              size="sm"
            >
              Comprar Agora
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg
            className="w-full h-full"
            viewBox="0 0 1200 800"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <pattern
                id="dots"
                x="0"
                y="0"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="20" cy="20" r="2" fill="currentColor" />
              </pattern>
            </defs>
            <rect width="1200" height="800" fill="url(#dots)" />
          </svg>
        </div>

        {/* Hero Content */}
        <div className="container relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <div className="inline-block px-4 py-2 bg-secondary/50 rounded-full">
                <span className="text-sm font-medium text-chart-3">
                  ✨ Cuidados Artesanais Premium
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Grooming de
                <span className="block text-accent">Qualidade Superior</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
                Produtos de cuidados masculinos formulados com ingredientes
                naturais e técnicas artesanais. Cada produto é uma obra de arte
                para sua rotina de beleza.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-accent hover:bg-chart-2 text-white rounded-full px-8 group"
              >
                Explorar Coleção
                <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-full px-8 border-accent text-accent hover:bg-secondary/20"
              >
                Saiba Mais
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="flex items-center gap-8 pt-4">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-accent" />
                <span className="text-sm font-medium">100% Natural</span>
              </div>
              <div className="flex items-center gap-2">
                <Leaf className="w-5 h-5 text-accent" />
                <span className="text-sm font-medium">Eco-Friendly</span>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative h-96 md:h-full flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-chart-1/20 to-accent/20 rounded-3xl blur-3xl" />
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663522639478/mrHeL7zmyVXiaxKLBCCFmF/hero-banner-CnWzJb22quDghmjoqxcvLF.webp"
              alt="Premium grooming products"
              className="relative w-full h-full object-cover rounded-3xl shadow-2xl hover:shadow-3xl transition-shadow duration-300"
            />
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-accent rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-accent rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Por que Escolher Artisan Alchemy?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Cada detalhe importa quando se trata de cuidados pessoais
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Leaf,
                title: "Ingredientes Naturais",
                description:
                  "Formulados com óleos essenciais e extratos botânicos puros",
              },
              {
                icon: Shield,
                title: "Qualidade Testada",
                description:
                  "Dermatologicamente testado e aprovado para todos os tipos de pele",
              },
              {
                icon: Sparkles,
                title: "Artesanato Premium",
                description:
                  "Produção limitada com atenção aos mínimos detalhes",
              },
            ].map((feature, index) => (
              <Card
                key={index}
                className="p-8 bg-white border-border hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section ref={productsRef} id="products" className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Nossa Coleção
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Produtos cuidadosamente selecionados para sua rotina de grooming
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Beard Oil Premium",
                price: "R$ 89,90",
                image:
                  "https://d2xsxph8kpxj0f.cloudfront.net/310519663522639478/mrHeL7zmyVXiaxKLBCCFmF/product-showcase-1-4fzHLMnX7iUaPA6pdLR7eB.webp",
                description: "Óleo nutritivo para barba com aroma sofisticado",
              },
              {
                name: "Grooming Cream",
                price: "R$ 79,90",
                image:
                  "https://d2xsxph8kpxj0f.cloudfront.net/310519663522639478/mrHeL7zmyVXiaxKLBCCFmF/lifestyle-grooming-SB9vqR6axDpshUFG4hBL2B.webp",
                description: "Creme modelador com fixação natural",
              },
              {
                name: "Natural Ingredients Kit",
                price: "R$ 149,90",
                image:
                  "https://d2xsxph8kpxj0f.cloudfront.net/310519663522639478/mrHeL7zmyVXiaxKLBCCFmF/ingredients-natural-KvwEz5XsapfBMaihoyoaJb.webp",
                description: "Kit completo com ingredientes naturais",
              },
            ].map((product, index) => (
              <div
                key={index}
                className="group cursor-pointer animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Card className="overflow-hidden border-border hover:shadow-xl transition-all duration-300">
                  <div className="relative h-64 overflow-hidden bg-secondary/20">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-accent">
                        {product.price}
                      </span>
                      <Button
                        size="sm"
                        className="bg-accent hover:bg-chart-2 text-white rounded-full"
                      >
                        Adicionar
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section
        ref={testimonialsRef}
        id="testimonials"
        className="py-20 relative overflow-hidden"
      >
        {/* Background Image */}
        <div className="absolute inset-0 opacity-30">
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663522639478/mrHeL7zmyVXiaxKLBCCFmF/testimonial-background-URG8ZeukhJrH2RYacDmvTa.webp"
            alt="background"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="container relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              O Que Nossos Clientes Dizem
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experiências reais de homens que transformaram sua rotina de
              grooming
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Carlos Silva",
                role: "Empresário",
                content:
                  "Produtos incríveis! A qualidade é notável e o aroma é sofisticado. Recomendo para todos os homens que se importam com sua aparência.",
                rating: 5,
              },
              {
                name: "Pedro Santos",
                role: "Designer",
                content:
                  "Finalmente encontrei produtos que realmente funcionam. Minha barba nunca esteve tão bem cuidada e hidratada.",
                rating: 5,
              },
              {
                name: "João Oliveira",
                role: "Advogado",
                content:
                  "A atenção aos detalhes é impressionante. Cada produto é uma experiência premium. Vale muito a pena investir.",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <Card
                key={index}
                className="p-8 bg-white/95 backdrop-blur-sm border-border hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-chart-1 text-chart-1"
                    />
                  ))}
                </div>
                <p className="text-foreground mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>
                <div>
                  <p className="font-bold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-accent to-chart-2">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Pronto para Elevar Seu Grooming?
          </h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
            Junte-se a milhares de homens que já descobriram a qualidade
            premium da Artisan Alchemy
          </p>
          <Button
            size="lg"
            className="bg-white text-accent hover:bg-secondary/90 rounded-full px-8 font-bold"
          >
            Comprar Agora
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-6 h-6 text-accent" />
                <span className="font-bold text-lg">Artisan Alchemy</span>
              </div>
              <p className="text-white/70 text-sm">
                Cuidados masculinos premium com ingredientes naturais
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Produtos</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Barba
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Pele
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Cabelo
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Sobre Nós
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Contato
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Blog
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Privacidade
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Termos
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/20 pt-8 text-center text-sm text-white/70">
            <p>
              © 2026 Artisan Alchemy. Todos os direitos reservados. | Feito com
              ❤️ para homens que se importam
            </p>
          </div>
        </div>
      </footer>

      {/* Animations */}
      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-in-left {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slide-in-right {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }

        .animate-slide-in-left {
          animation: slide-in-left 0.8s ease-out forwards;
        }

        .animate-slide-in-right {
          animation: slide-in-right 0.8s ease-out forwards;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
