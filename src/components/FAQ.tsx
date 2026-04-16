"use client";

import { useState } from "react";

const FAQS = [
  {
    question: "Quanto custa a instalação de rede de proteção?",
    answer: "O valor varia conforme o tamanho da área, tipo de rede e quantidade de pontos de fixação. Oferecemos orçamento grátis e sem compromisso. Entre em contato pelo WhatsApp para uma cotação personalizada.",
  },
  {
    question: "Qual o material utilizado nas redes?",
    answer: "Utilizamos redes de polietileno de alta densidade (PEAD) com tratamento anti-UV, que suportam até 500kg de força. O material não conduz eletricidade, não oxida e não absorve água.",
  },
  {
    question: "A rede é segura para crianças e animais?",
    answer: "Sim! Nossas redes são certificadas conforme a norma ABNT NBR 16046, que estabelece os requisitos de segurança para redes de proteção. São testadas pelo Instituto Falcão Bauer.",
  },
  {
    question: "Quanto tempo demora a instalação?",
    answer: "A instalação geralmente é feita em poucas horas, dependendo da quantidade de pontos. Após a aprovação do orçamento, agendamos em até 24 horas.",
  },
  {
    question: "Vocês atendem apartamentos em andares altos?",
    answer: "Sim, atendemos apartamentos em qualquer andar. Nossa equipe é treinada para trabalhar em altura com total segurança, utilizando EPIs e equipamentos adequados.",
  },
  {
    question: "A rede estraga com sol e chuva?",
    answer: "Não. Nossas redes possuem tratamento anti-UV que protege contra a degradação solar. O material é resistente a intempéries e tem durabilidade de 8 a 10 anos.",
  },
  {
    question: "Qual a garantia do serviço?",
    answer: "Oferecemos garantia de 5 anos contra defeitos de fabricação e instalação. Nossa equipe também realiza manutenções periódicas caso necessário.",
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-gray-200">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left"
      >
        <span className="font-medium text-text pr-4">{question}</span>
        <svg
          className={`w-5 h-5 text-primary shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="pb-5 text-sm text-text-light leading-relaxed">
          {answer}
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="py-16 md:py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">
            Dúvidas Frequentes
          </h2>
          <p className="text-text-light">
            Tire suas dúvidas sobre nossos serviços
          </p>
        </div>

        <div>
          {FAQS.map((faq) => (
            <FAQItem key={faq.question} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
}
