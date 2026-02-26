import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function Privacidade() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-300 p-6 md:p-12">
      <div className="max-w-2xl mx-auto">
        <Link href="/" className="inline-flex items-center gap-2 text-blue-400 mb-8 hover:text-blue-300 transition-colors">
          <ArrowLeft size={20} />
          <span>Voltar para o início</span>
        </Link>

        <h1 className="text-3xl font-bold text-white mb-6">Política de Privacidade</h1>
        
        <div className="space-y-8 text-sm md:text-base leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">1. Coleta de Dados</h2>
            <p>Nós não solicitamos nem armazenamos dados pessoais como nome, endereço ou documentos em nosso banco de dados. Sua navegação é anônima dentro do nosso site.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">2. Uso de Cookies</h2>
            <p>Utilizamos tecnologias básicas para entender o tráfego do site. O Mercado Livre também pode utilizar cookies para identificar que a indicação partiu do nosso portal quando você clica em uma oferta.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">3. Anúncios</h2>
            <p>Se você chegou até aqui através de um anúncio no Instagram ou Facebook, essas plataformas podem coletar dados de navegação conforme as políticas de privacidade delas.</p>
          </section>
        </div>
      </div>
    </main>
  );
}