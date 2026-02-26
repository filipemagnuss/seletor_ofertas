import React from 'react';
import Link from 'next/link';
import { Star, ChevronRight, ExternalLink } from 'lucide-react';
import { produtos } from '../data/produtos';

export default function Page() {
  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-yellow-400 via-orange-500 to-purple-900 flex flex-col font-sans text-white">
      
      <nav className="p-4 flex items-center justify-center border-b border-white/10 bg-black/20 backdrop-blur-md sticky top-0 z-50 w-full">
        <span className="font-black italic tracking-tighter text-xl drop-shadow-md">
          GARIMPO<span className="text-blue-500">FITNESS</span>
        </span>
      </nav>

      <div className="w-full max-w-md mx-auto flex flex-col items-center z-10 flex-grow pt-8 px-4">
        
        <h1 className="text-2xl font-extrabold text-center text-white leading-normal drop-shadow-lg mb-8 px-2">
          As melhores ofertas da <span className="text-yellow-300 underline decoration-yellow-300/50">internet</span> separadas para você!
        </h1>

        <div className="w-full flex flex-col gap-4 pb-12">
          {produtos.map((produto) => (
            <Link
              key={produto.id}
              href={`/produto/${produto.id}`}
              className={`
                group relative flex items-center p-3 rounded-2xl transition-all duration-300 ease-in-out transform 
                border backdrop-blur-xl shadow-2xl
                hover:-translate-y-1 hover:shadow-blue-500/20
                ${produto.destaque 
                  ? 'bg-blue-600/30 border-blue-400/50 shadow-blue-500/30 scale-105 my-3 ring-1 ring-blue-300/50' 
                  : 'bg-white/10 border-white/20 hover:bg-white/20 hover:border-white/40'
                }
              `}
            >
              {produto.destaque && (
                <div className="absolute -top-3 -right-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-xs font-bold text-white px-3 py-1 rounded-full shadow-lg shadow-orange-500/20 animate-pulse flex items-center gap-1 border border-yellow-300/50">
                  <Star className="w-3 h-3 fill-white" /> Oferta do Dia
                </div>
              )}

              <img 
                src={produto.imagem} 
                alt={produto.nome} 
                className="w-20 h-20 rounded-xl object-cover bg-black/20 border border-white/10 flex-shrink-0 shadow-sm group-hover:scale-105 transition-transform"
              />

              <div className="flex-1 ml-4 text-left">
                <h2 className="font-bold leading-tight text-white text-lg drop-shadow-sm">
                  {produto.nome}
                </h2>
                <div className="flex flex-col mt-1">
                  <span className={`text-sm font-medium ${produto.destaque ? 'text-blue-100' : 'text-gray-200'}`}>
                    {produto.descricao}
                  </span>
                  <span className="text-base font-extrabold mt-1 text-yellow-300 drop-shadow-sm">
                    {produto.preco}
                  </span>
                </div>
              </div>

              <div className={`p-2.5 rounded-full mr-1 transition-colors backdrop-blur-md border border-white/10 ${produto.destaque ? 'bg-blue-500/50 text-white' : 'bg-white/10 text-gray-200 group-hover:bg-white/30 group-hover:text-white'}`}>
                <ChevronRight className="w-5 h-5" />
              </div>
            </Link>
          ))}
        </div>

        <div className="pt-4 pb-8 text-center">
          <p className="text-sm text-blue-100/80 flex items-center justify-center gap-1 font-medium py-2 px-4 rounded-full bg-black/20 backdrop-blur-sm border border-white/10">
            <ExternalLink className="w-3 h-3" /> Links 100% Seguros - Direto para o App Oficial
          </p>
        </div>
      </div>

      <footer className="w-full mt-auto pt-10 pb-6 border-t border-white/20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-white/60 text-sm mb-2">
            © 2026 Garimpo Fitness. Participamos do programa de afiliados do Mercado Livre. 
          </p>
          <p className="text-white/50 text-xs mb-6">
            Desenvolvido por <span className="text-white/80">Gustavo Jacob</span> & <span className="text-white/80">Filipe Magnus</span>
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6 text-xs font-bold text-white/70 uppercase tracking-widest">
            <Link href="/termos" className="hover:text-white transition-colors">Termos de Uso</Link>
            <Link href="/privacidade" className="hover:text-white transition-colors">Privacidade</Link>
            <a href="mailto:filipehahnmagnus@gmail.com" className="hover:text-white transition-colors">Contato</a>
          </div>
        </div>
      </footer>
    </div>
  );
}