'use client';

import React, { use, useEffect, useRef } from 'react';
import Link from 'next/link';

import { ShoppingCart, ArrowLeft, Star, CheckCircle2, ShieldCheck, TrendingUp, MessageCircle } from 'lucide-react';
import { produtos } from '../../../data/produtos';

export default function PaginaProduto({ params }: { params: Promise<{ id: string }> }) {
  const resolvidoParams = use(params);
  const carrosselRef = useRef<HTMLDivElement>(null);

  const produto = produtos.find((p) => p.id.toString() === resolvidoParams.id);
  const outrosProdutos = produtos.filter((p) => p.id.toString() !== resolvidoParams.id);

  useEffect(() => {
    const intervalo = setInterval(() => {
      if (carrosselRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = carrosselRef.current;
        
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          carrosselRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          carrosselRef.current.scrollBy({ left: clientWidth, behavior: 'smooth' });
        }
      }
    }, 3000);

    return () => clearInterval(intervalo);
  }, []);

  if (!produto) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-white">
        <h1 className="text-2xl mb-4 font-bold">Produto não encontrado.</h1>
        <Link href="/" className="text-blue-400 hover:text-blue-300 flex items-center gap-2 transition-colors">
          <ArrowLeft size={20} /> Voltar para a vitrine principal
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black text-white pb-28">
      
      <nav className="p-4 flex items-center border-b border-white/10 bg-black/20 backdrop-blur-md sticky top-0 z-50">
        <Link href="/" className="flex items-center gap-2 text-white/70 hover:text-white transition-colors bg-white/5 px-4 py-2 rounded-full border border-white/10 text-sm font-medium">
          <ArrowLeft size={16} /> Voltar
        </Link>
        <span className="mx-auto pr-24 font-black italic tracking-tighter text-lg">GARIMPO<span className="text-blue-500">FITNESS</span></span>
      </nav>

      <main className="max-w-xl mx-auto px-4 pt-8">

        <div className="bg-white/5 rounded-3xl p-6 border border-white/10 backdrop-blur-xl shadow-2xl mb-8">
          <div className="relative">
            <img 
              src={produto.imagem} 
              alt={produto.nome} 
              className="w-full h-80 object-cover rounded-2xl mb-6 shadow-lg bg-black/40 border border-white/5"
            />
            {produto.destaque && (
              <div className="absolute -top-3 -right-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-black px-4 py-1.5 rounded-full flex items-center gap-1 shadow-lg shadow-orange-500/30 animate-pulse">
                <Star size={14} fill="white" /> OFERTA DO DIA
              </div>
            )}
          </div>
          
          <h1 className="text-3xl md:text-4xl font-extrabold mb-3 leading-tight">{produto.nome}</h1>
          <p className="text-blue-400 font-medium mb-6 text-lg">{produto.descricao}</p>
          
          <div className="flex items-center justify-between bg-black/30 rounded-2xl p-4 border border-white/5">
            <div>
              <p className="text-white/50 text-sm font-medium mb-1">Preço exclusivo</p>
              <span className="text-4xl font-black text-yellow-400 drop-shadow-md">{produto.preco}</span>
            </div>
            <ShieldCheck className="text-green-400 w-10 h-10 opacity-80" />
          </div>
        </div>

        <div className="mb-10 px-2">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            Por que escolher este produto?
          </h2>
          <p className="text-white/70 leading-relaxed mb-6 text-lg">
            {produto.detalhes}
          </p>
          
          <div className="space-y-3">
            {produto.beneficios.map((beneficio, index) => (
              <div key={index} className="flex items-start gap-3 bg-white/5 p-3 rounded-xl border border-white/5">
                <CheckCircle2 className="text-green-400 w-6 h-6 flex-shrink-0" />
                <span className="text-white/90 font-medium">{beneficio}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="mb-12 px-2">
          <a 
            href="https://chat.whatsapp.com/EsM3SmESuGz4Zmo3GjqIgm"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-green-500 hover:bg-green-600 text-white font-black py-4 px-2 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-xl shadow-green-500/30 text-[15px] sm:text-lg border border-green-400/30 group relative overflow-hidden"
          >

            <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />
            
            <MessageCircle size={28} className="flex-shrink-0 group-hover:scale-110 transition-transform" />
            <span className="text-center leading-tight">ENTRAR NO GRUPO DE OFERTAS EXCLUSIVAS</span>
          </a>
        </div>

        <div className="mb-8 px-2">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-yellow-400 animate-pulse">
            <TrendingUp size={24} /> Aproveite e veja também:
          </h2>
          
          <div 
            ref={carrosselRef}
            className="flex overflow-x-auto gap-4 pb-4 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] scroll-smooth"
          >
            {outrosProdutos.map((item) => (
              <Link
                key={item.id}
                href={`/produto/${item.id}`}
                className="flex-shrink-0 w-[calc(50%-8px)] bg-white/5 rounded-2xl border border-white/10 p-3 snap-start hover:bg-white/10 transition-colors shadow-lg"
              >
                <img 
                  src={item.imagem} 
                  alt={item.nome} 
                  className="w-full h-32 object-cover rounded-xl mb-3 bg-black/40 border border-white/5" 
                />
                <h3 className="font-bold text-sm text-white line-clamp-2 mb-1 leading-snug h-10">
                  {item.nome}
                </h3>
                <span className="text-yellow-400 font-black text-lg block mt-1">
                  {item.preco}
                </span>
                <span className="text-xs text-blue-400 mt-2 block font-medium">Ver detalhes →</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="fixed bottom-0 left-0 w-full p-4 z-40 bg-gradient-to-t from-black via-black/90 to-transparent">
          <div className="max-w-xl mx-auto">
            <a 
              href={produto.linkUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-4 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-xl shadow-blue-500/30 text-lg border border-blue-400/30 group"
            >
              <ShoppingCart size={24} className="group-hover:scale-110 transition-transform" />
              COMPRAR COM DESCONTO
            </a>
            <p className="text-center text-xs text-white/50 mt-2 font-medium flex items-center justify-center gap-1 drop-shadow-md">
              <ShieldCheck size={12} /> Compra 100% segura. Você será redirecionado para a loja oficial.
            </p>
          </div>
        </div>

      </main>
    </div>
  );
}