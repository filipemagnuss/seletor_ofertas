import React from 'react';
import { ExternalLink, Star, ChevronRight, ShoppingBag } from 'lucide-react';

export const metadata = {
  title: 'Garimpo Fitness',
  description: 'As melhores ofertas do Mercado Livre separadas e testadas para você!',
};

export default function Page() {
  const produtos = [
    {
      id: 3,
      nome: "Creatina Soldiers 500g",
      preco: "R$ 44,90", 
      descricao: "+1 Milhão de vendas! 100% Pura.",
      imagem: "/produtos/creatina_soldiers.webp",
      linkUrl: "https://mercadolivre.com/sec/1AJEpCH",
      destaque: true
    },
    {
      id: 1,
      nome: "Kit 5 Faixas Elásticas",
      preco: "R$ 19,00",
      descricao: "Mini bands com manual em PDF",
      imagem: "/produtos/faixa.webp",
      linkUrl: "https://mercadolivre.com/sec/1ab5P3a",
      destaque: false
    },
    {
      id: 2,
      nome: "Creatina Max Titanium",
      preco: "R$ 27,90",
      descricao: "Mono hidratada - 0% Sódio",
      imagem: "/produtos/creatina_max.webp",
      linkUrl: "https://mercadolivre.com/sec/2oPWJGw",
      destaque: false
    },
    {
      id: 4,
      nome: "Melatonina Dr. Good Gummy",
      preco: "R$ 44,90",
      descricao: "60 Gomas Sabor Morango (Sem Açúcar)",
      imagem: "/produtos/melatonina.webp",
      linkUrl: "https://mercadolivre.com/sec/1QXUTzr",
      destaque: false
    },
    {
      id: 5,
      nome: "Testo Essencial Labs",
      preco: "R$ 54,77",
      descricao: "Feno Grego + Boro + Zinco",
      imagem: "/produtos/suplemento.webp",
      linkUrl: "https://mercadolivre.com/sec/2bVJuT3",
      destaque: false
    },
    {
      id: 6,
      nome: "Whey Pro Max Titanium 1kg",
      preco: "R$ 78,99",
      descricao: "Alto teor de proteínas (Chocolate)",
      imagem: "/produtos/whey_max.webp",
      linkUrl: "https://mercadolivre.com/sec/2i1QVCw",
      destaque: false
    },
    {
      id: 7,
      nome: "Kit 6 Camisetas Dry Fit",
      preco: "R$ 138,06",
      descricao: "Tecido leve, ideal para treinos",
      imagem: "/produtos/camisas.webp",
      linkUrl: "https://mercadolivre.com/sec/24y5x5y",
      destaque: false
    },
    {
      id: 8,
      nome: "Ômega 3 Omegafor Plus",
      preco: "R$ 232,35",
      descricao: "Ultra concentração - 240 cápsulas",
      imagem: "/produtos/suplemento_alimentar.webp",
      linkUrl: "https://mercadolivre.com/sec/2oWZp67",
      destaque: false
    }
  ];

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-yellow-400 via-orange-500 to-purple-900 flex flex-col items-center py-12 px-4 font-sans text-white">
      
      <div className="w-full max-w-md flex flex-col items-center z-10">
        
        <div className="relative group">
          <img 
            src="/logo.png" 
            alt="Logo da Loja" 
            className="w-32 h-32 rounded-full object-cover border-4 border-white/30 shadow-2xl ring-2 ring-white/20 hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute bottom-1 right-1 bg-blue-500/80 backdrop-blur-sm rounded-full p-2 border border-white/50 shadow-lg">
            <ShoppingBag className="w-5 h-5 text-white" />
          </div>
        </div>

        <h1 className="mt-6 text-3xl font-extrabold text-white tracking-tight drop-shadow-lg text-center">
          Garimpo Fitness
        </h1>
        <p className="mt-3 text-center text-blue-100 font-medium px-4 leading-relaxed drop-shadow">
          Os melhores preços do <span className="text-yellow-300 font-bold underline decoration-yellow-300/50">Mercado Livre</span> separados e testadas para você!
        </p>

        <div className="w-full mt-10 flex flex-col gap-4 pb-12">
          {produtos.map((produto) => (
            <a
              key={produto.id}
              href={produto.linkUrl}
              target="_blank"
              rel="noopener noreferrer"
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
            </a>
          ))}
        </div>

        <div className="mt-auto pt-4 pb-8 text-center">
          <p className="text-sm text-blue-100/80 flex items-center justify-center gap-1 font-medium py-2 px-4 rounded-full bg-black/20 backdrop-blur-sm border border-white/10">
            <ExternalLink className="w-3 h-3" /> Links 100% Seguros - Direto para o App
          </p>
        </div>

      </div>
    </div>
  );
}