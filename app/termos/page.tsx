import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function Termos() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-300 p-6 md:p-12">
      <div className="max-w-2xl mx-auto">
        <Link href="/" className="inline-flex items-center gap-2 text-blue-400 mb-8 hover:text-blue-300 transition-colors">
          <ArrowLeft size={20} />
          <span>Voltar para o início</span>
        </Link>

        <h1 className="text-3xl font-bold text-white mb-6">Termos de Uso</h1>
        
        <div className="space-y-8 text-sm md:text-base leading-relaxed">
          <p>Bem-vindo ao <strong>Garimpo Fitness</strong>. Ao utilizar nosso site, você concorda com os seguintes termos:</p>
          
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">1. O que fazemos</h2>
            <p>O Garimpo Fitness é uma plataforma de indicação. Nós selecionamos as melhores ofertas de suplementos e acessórios fitness no Mercado Livre e facilitamos o seu acesso a elas.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">2. Programa de Afiliados</h2>
            <p>Declaramos que somos afiliados do Mercado Livre. Ao clicar em nossos links, você é direcionado ao site oficial deles. Podemos receber uma comissão caso você realize uma compra, mas isso não aumenta o preço para você.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">3. Responsabilidade Limitada</h2>
            <p>Não somos responsáveis pela venda, entrega, garantia ou qualidade dos produtos. Todo o processo de compra ocorre dentro do ecossistema do Mercado Livre.</p>
          </section>
        </div>
      </div>
    </main>
  );
}