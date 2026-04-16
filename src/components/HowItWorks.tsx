"use client";

import AnimateOnScroll from "./AnimateOnScroll";
import { StaggerContainer, StaggerItem } from "./AnimateOnScroll";

const STEPS = [
  {
    number: "1",
    title: "Solicite seu Orçamento",
    description: "Entre em contato pelo WhatsApp ou telefone. Informe o tipo de imóvel e quantidade de pontos.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
  {
    number: "2",
    title: "Visita Técnica Gratuita",
    description: "Nossa equipe vai até o seu imóvel para medição e orçamento detalhado. Sem compromisso!",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
  },
  {
    number: "3",
    title: "Instalação em até 24h",
    description: "Após a aprovação, a instalação é feita de forma rápida, limpa e profissional.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4">
        <AnimateOnScroll variant="fadeUp">
          <div className="text-center mb-14">
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">
              Instalação Simples e Rápida
            </h2>
            <p className="text-text-light">
              Em apenas 3 passos, sua família estará protegida
            </p>
          </div>
        </AnimateOnScroll>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4" staggerDelay={0.2}>
          {STEPS.map((step, index) => (
            <StaggerItem key={step.number}>
              <div className="relative text-center">
                {/* Connector line */}
                {index < STEPS.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] border-t-2 border-dashed border-secondary/30" />
                )}

                {/* Number circle with gradient */}
                <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-full mb-5 bg-gradient-to-br from-primary to-secondary text-white shadow-lg">
                  <span className="text-2xl font-bold">{step.number}</span>
                </div>

                <h3 className="text-lg font-bold text-text mb-2">{step.title}</h3>
                <p className="text-sm text-text-light leading-relaxed max-w-xs mx-auto">{step.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
