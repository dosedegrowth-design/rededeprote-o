"use client";

import Image from "next/image";
import { WHATSAPP_CTA_LINK } from "@/lib/constants";
import { StaggerContainer, StaggerItem } from "./AnimateOnScroll";
import AnimateOnScroll from "./AnimateOnScroll";

const SERVICES = [
  {
    title: "Redes para Apartamentos",
    description: "Proteção completa para janelas e sacadas de apartamentos em qualquer andar.",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80",
    badge: "Mais Procurado",
  },
  {
    title: "Varandas e Sacadas",
    description: "Redes sob medida para varandas gourmet e sacadas. Não interfere na ventilação.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80",
  },
  {
    title: "Proteção para Crianças",
    description: "Segurança para os pequenos em janelas, sacadas e escadas. Material certificado ABNT.",
    image: "https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?w=600&q=80",
  },
  {
    title: "Proteção para Pets",
    description: "Evite acidentes com seus animais de estimação. Redes que impedem quedas e fugas.",
    image: "https://images.unsplash.com/photo-1615497001839-b0a0eac3274c?w=600&q=80",
  },
  {
    title: "Escolas e Quadras",
    description: "Redes esportivas e de proteção para escolas, quadras e áreas de lazer.",
    image: "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=600&q=80",
  },
  {
    title: "Tela Mosquiteira",
    description: "Proteção contra insetos sem perder ventilação natural. Janelas e portas.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
  },
];

export default function Services() {
  return (
    <section id="servicos" className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <AnimateOnScroll variant="fadeUp">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">
              Soluções em Proteção para Cada Necessidade
            </h2>
            <p className="text-text-light max-w-2xl mx-auto">
              Instalação profissional de redes e telas de proteção para todos os tipos de ambiente
            </p>
          </div>
        </AnimateOnScroll>

        <StaggerContainer
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          staggerDelay={0.1}
        >
          {SERVICES.map((service) => (
            <StaggerItem key={service.title}>
              <a
                href={WHATSAPP_CTA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-white border border-gray-100 rounded-2xl overflow-hidden transition-all hover:shadow-xl hover:shadow-secondary/10 hover:border-secondary/20 block"
              >
                {/* Image */}
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                  {service.badge && (
                    <span className="absolute top-3 right-3 bg-accent text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                      {service.badge}
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-text mb-2 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-text-light leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <div className="text-secondary text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    Solicitar Orçamento
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </a>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
