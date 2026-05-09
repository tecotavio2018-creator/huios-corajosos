import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronRight, Heart, Shield, Star, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { getLoginUrl } from "@/const";

// Lion Icon Component
function LionIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* Mane */}
      <circle cx="50" cy="40" r="28" opacity="0.9" />
      {/* Head */}
      <circle cx="50" cy="50" r="18" />
      {/* Left Eye */}
      <circle cx="44" cy="48" r="2.5" fill="white" />
      {/* Right Eye */}
      <circle cx="56" cy="48" r="2.5" fill="white" />
      {/* Nose */}
      <path d="M 50 52 L 48 56 L 52 56 Z" fill="white" />
      {/* Mouth */}
      <path d="M 50 56 Q 45 58 42 56" stroke="white" strokeWidth="1.5" fill="none" />
      {/* Ears */}
      <circle cx="38" cy="35" r="6" />
      <circle cx="62" cy="35" r="6" />
    </svg>
  );
}

/**
 * Design Philosophy: Huios Corajosos
 * Brand: Produtos que refletem coragem, força e autenticidade bíblica. Huios (filhos em grego) celebra a coragem de ser autêntico e diferente.
 * Color Palette: Primary #FF6B35, Accent #E55A24
 * Typography: Lora (display) + Poppins (body)
 * Generated: 2026-05-09T13:52:55.275389
 */

export default function Home() {
  const { isAuthenticated } = useAuth();
  const createCheckout = trpc.stripe.createCheckoutSession.useMutation();

  const [isScrolled, setIsScrolled] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const productsRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);

  const handleBuyProduct = async (productId: string, productName: string, priceInCents: number) => {
    if (!isAuthenticated) {
      window.location.href = getLoginUrl();
      return;
    }

    try {
      toast.loading("Redirecionando para checkout...");
      const result = await createCheckout.mutateAsync({
        items: [{
          productId,
          productName,
          quantity: 1,
          priceInCents,
        }],
      });

      if (result.checkoutUrl) {
        window.open(result.checkoutUrl, "_blank");
        toast.dismiss();
        toast.success("Checkout aberto em uma nova aba!");
      }
    } catch (error) {
      toast.dismiss();
      toast.error("Erro ao criar checkout. Tente novamente.");
      console.error("Checkout error:", error);
    }
  };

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
            <img src="/manus-storage/huios-logo_f0e0c34e.png" alt="Huios Corajosos" className="h-10 w-auto" />
            <span className="text-xl font-bold text-foreground hidden sm:inline">
              Huios Corajosos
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
              className="bg-accent hover:bg-chart-3 text-white rounded-full px-6"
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
        <div className="container relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <div className="inline-block px-4 py-2 bg-secondary/50 rounded-full">
                <span className="text-sm font-medium text-accent">
                  ✨ Coragem e Força
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Bem-vindo a
                <span className="block text-accent">Huios Corajosos</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
                Produtos que refletem coragem, força e autenticidade bíblica. Huios (filhos em grego) celebra a coragem de ser autêntico e diferente.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-accent hover:bg-chart-3 text-white rounded-full px-8 group"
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

            <div className="flex items-center gap-8 pt-4">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-accent" />
                <span className="text-sm font-medium">Qualidade Garantida</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-accent" />
                <span className="text-sm font-medium">Feito com Paixão</span>
              </div>
            </div>
          </div>

          <div className="relative h-96 md:h-full flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-chart-2/20 rounded-3xl blur-3xl" />
            <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-accent/10 to-transparent rounded-3xl animate-fade-in">
              <img src="/manus-storage/huios-logo_f0e0c34e.png" alt="Huios Corajosos" className="h-64 w-auto animate-float" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Por que escolher Huios Corajosos?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Qualidade, design e autenticidade em cada produto
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Sparkles,
                title: "Design Premium",
                description: "Produtos com design sofisticado e acabamento impecável",
              },
              {
                icon: Shield,
                title: "Qualidade Garantida",
                description: "Materiais de alta qualidade com durabilidade comprovada",
              },
              {
                icon: Heart,
                title: "Feito com Paixão",
                description: "Cada detalhe é pensado com cuidado e dedicação",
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
              Produtos selecionados com qualidade e estilo
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Camiseta Huios Corajosos",
                price: "R$ 80,00",
                image: "/manus-storage/camiseta-product_4f398bf0.png",
                description: "Camiseta premium com design exclusivo e logo bordado em laranja vibrante",
              },
              {
                name: "Boné Corajoso",
                price: "R$ 60,00",
                image: "/manus-storage/bone-product_9f06162b.png",
                description: "Boné com logo bordado em laranja vibrante, ajustável e confortável",
              },
              {
                name: "Copo Térmico Huios",
                price: "R$ 60,00",
                image: "/manus-storage/copo-product_768dbef0.png",
                description: "Copo térmico com design Huios Corajosos, mantém bebida quente ou fria",
              }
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
                        className="bg-accent hover:bg-chart-3 text-white rounded-full"
                        onClick={() => {
                          const priceMap: Record<string, number> = {
                            "Camiseta Huios Corajosos": 8000,
                            "Boné Corajoso": 6000,
                            "Copo Térmico Huios": 6000,
                          };
                          const productId = product.name.toLowerCase().replace(/\s+/g, "_");
                          handleBuyProduct(productId, product.name, priceMap[product.name] || 6000);
                        }}
                        disabled={createCheckout.isPending}
                      >
                        {createCheckout.isPending ? "Processando..." : "Adicionar"}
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
        className="py-20 bg-secondary/30"
      >
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              O Que Nossos Clientes Dizem
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[{
                name: "Cliente Premium",
                role: "Empresário",
                content: "Excelente qualidade e atendimento. Recomendo!",
                rating: 5,
              },
            {
                name: "Cliente Satisfeito",
                role: "Profissional",
                content: "Produtos incríveis com design sofisticado.",
                rating: 5,
              },
            {
                name: "Cliente Feliz",
                role: "Influenciador",
                content: "Marca que reflete qualidade e autenticidade.",
                rating: 5,
              }
            ].map((testimonial, index) => (
              <Card
                key={index}
                className="p-8 bg-white border-border hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-accent text-accent"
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
      <section className="py-20 bg-gradient-to-r from-accent to-chart-3">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Pronto para Comprar?
          </h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
            Junte-se a milhares de clientes satisfeitos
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
                <img src="/manus-storage/huios-logo_f0e0c34e.png" alt="Huios Corajosos" className="h-10 w-auto" />
                <span className="font-bold text-lg">Huios Corajosos</span>
              </div>
              <p className="text-white/70 text-sm">
                Produtos que refletem coragem, força e autenticidade bíblica. Huios (filhos em grego) celebra a coragem de ser autêntico e diferente.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Produtos</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li><a href="#products" className="hover:text-accent transition-colors">Camiseta Huios</a></li>
                <li><a href="#products" className="hover:text-accent transition-colors">Boné Corajoso</a></li>
                <li><a href="#products" className="hover:text-accent transition-colors">Copo Térmico</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li><a href="#" className="hover:text-accent transition-colors">Sobre Nós</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Contato</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li><a href="#" className="hover:text-accent transition-colors">Privacidade</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Termos</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/20 pt-8 text-center text-sm text-white/70">
            <p>
              © {new Date().getFullYear()} Huios Corajosos. Todos os direitos reservados.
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

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
}
