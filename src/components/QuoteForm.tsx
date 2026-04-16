"use client";

import { useState } from "react";
import Image from "next/image";
import { WHATSAPP_NUMBER } from "@/lib/constants";
import AnimateOnScroll from "./AnimateOnScroll";

export default function QuoteForm() {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [tipoImovel, setTipoImovel] = useState("");
  const [quantidade, setQuantidade] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mensagem = [
      `Olá! Gostaria de um orçamento para rede de proteção.`,
      ``,
      `*Nome:* ${nome}`,
      `*Telefone:* ${telefone}`,
      `*Tipo de imóvel:* ${tipoImovel}`,
      `*Qtd janelas/sacadas:* ${quantidade}`,
    ].join("\n");
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, "_blank");
  };

  return (
    <section className="bg-bg-light py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-4">
        <AnimateOnScroll variant="fadeUp">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Image side */}
              <div className="relative hidden lg:block min-h-[500px]">
                <Image
                  src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80"
                  alt="Profissional instalando rede de proteção"
                  fill
                  className="object-cover"
                  sizes="50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20" />
                {/* Overlay badge */}
                <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm rounded-xl px-5 py-3 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-bold text-text text-sm">+2.000 instalações</p>
                      <p className="text-xs text-text-light">em São Paulo</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form side */}
              <div className="p-6 md:p-10">
                {/* Urgency badge */}
                <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-semibold mb-6">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Resposta em até 5 minutos
                </div>

                <h2 className="text-2xl md:text-3xl font-bold text-primary mb-2">
                  Orçamento Grátis em 2 Minutos
                </h2>
                <p className="text-text-light mb-6">
                  Preencha e receba direto no seu WhatsApp
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="nome" className="block text-sm font-medium text-text mb-1">Seu Nome</label>
                      <input
                        id="nome" type="text" required value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        placeholder="Digite seu nome"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-secondary/50 focus:border-secondary outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="telefone" className="block text-sm font-medium text-text mb-1">WhatsApp</label>
                      <input
                        id="telefone" type="tel" required value={telefone}
                        onChange={(e) => setTelefone(e.target.value)}
                        placeholder="(11) 99999-9999"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-secondary/50 focus:border-secondary outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="tipo" className="block text-sm font-medium text-text mb-1">Tipo de Imóvel</label>
                      <select
                        id="tipo" required value={tipoImovel}
                        onChange={(e) => setTipoImovel(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-secondary/50 focus:border-secondary outline-none transition-all bg-white"
                      >
                        <option value="">Selecione</option>
                        <option value="Apartamento">Apartamento</option>
                        <option value="Casa">Casa</option>
                        <option value="Comercial">Comercial</option>
                        <option value="Outro">Outro</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="qtd" className="block text-sm font-medium text-text mb-1">Qtd Janelas/Sacadas</label>
                      <select
                        id="qtd" required value={quantidade}
                        onChange={(e) => setQuantidade(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-secondary/50 focus:border-secondary outline-none transition-all bg-white"
                      >
                        <option value="">Selecione</option>
                        <option value="1 a 3">1 a 3</option>
                        <option value="4 a 6">4 a 6</option>
                        <option value="7 ou mais">7 ou mais</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-3 bg-secondary hover:bg-secondary-dark text-white py-4 rounded-xl text-lg font-bold transition-all hover:scale-[1.02] shadow-lg shadow-secondary/30"
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Enviar pelo WhatsApp
                  </button>
                  <p className="text-center text-xs text-text-light">Sem compromisso. Resposta imediata.</p>
                </form>
              </div>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
