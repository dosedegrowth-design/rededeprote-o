"use client";

import AnimateOnScroll from "./AnimateOnScroll";
import { StaggerContainer, StaggerItem } from "./AnimateOnScroll";

const TESTIMONIALS = [
  {
    name: "Ana Carolina M.",
    location: "Moema, São Paulo",
    rating: 5,
    text: "Excelente serviço! Instalaram as redes em todas as janelas do meu apartamento no mesmo dia. Equipe educada e profissional. Recomendo!",
    color: "bg-blue-500",
  },
  {
    name: "Ricardo S.",
    location: "Vila Mariana, São Paulo",
    rating: 5,
    text: "Tenho 3 gatos e estava preocupado com as janelas. A instalação ficou perfeita, discreta e os gatos estão seguros. Garantia de 5 anos me deixou tranquilo.",
    color: "bg-green-500",
  },
  {
    name: "Fernanda L.",
    location: "Pinheiros, São Paulo",
    rating: 5,
    text: "Orçamento rápido pelo WhatsApp, preço justo e instalação no dia seguinte. Com filhos pequenos, não podia esperar. Super indico!",
    color: "bg-purple-500",
  },
  {
    name: "Marcos P.",
    location: "Tatuapé, São Paulo",
    rating: 5,
    text: "Melhor custo-benefício que encontrei. Pesquisei em vários lugares e aqui tive o melhor atendimento e preço. Material de qualidade.",
    color: "bg-orange-500",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-star" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function getInitials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2);
}

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-16 md:py-20 bg-bg-light">
      <div className="max-w-7xl mx-auto px-4">
        <AnimateOnScroll variant="fadeUp">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-star/10 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <Stars count={5} />
              <span className="text-text">4.9/5 - Avaliação Google</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">
              O Que Nossos Clientes Dizem
            </h2>
          </div>
        </AnimateOnScroll>

        <StaggerContainer
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          staggerDelay={0.1}
        >
          {TESTIMONIALS.map((t) => (
            <StaggerItem key={t.name}>
              <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow relative h-full">
                {/* Quote mark */}
                <div className="absolute top-4 right-4 text-5xl text-secondary/10 font-serif leading-none">&ldquo;</div>

                <Stars count={t.rating} />
                <p className="text-sm text-text-light leading-relaxed mt-3 mb-5 relative z-10">
                  &ldquo;{t.text}&rdquo;
                </p>

                <div className="flex items-center gap-3 border-t pt-4">
                  {/* Avatar with initials */}
                  <div className={`w-10 h-10 ${t.color} rounded-full flex items-center justify-center text-white font-bold text-sm`}>
                    {getInitials(t.name)}
                  </div>
                  <div>
                    <p className="font-semibold text-text text-sm">{t.name}</p>
                    <p className="text-xs text-text-light">{t.location}</p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
