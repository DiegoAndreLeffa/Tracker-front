import Link from "next/link";
import {
  Sparkles,
  Target,
  TrendingUp,
  Shield,
  Zap,
  CheckCircle2,
  X,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen w-full bg-[#0b0914] text-[#e2def2] font-sans selection:bg-[#913bfa] selection:text-white">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#e848f0] opacity-10 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#913bfa] opacity-10 rounded-full blur-[150px]"></div>
      </div>

      {/* Navigation */}
      <nav className="relative border-b border-[#913bfa]/20 backdrop-blur-sm z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-gradient-to-br from-[#e848f0] to-[#913bfa] p-2 rounded-xl">
              <Sparkles className="w-6 h-6 text-[#0b0914]" />
            </div>
            <span className="text-xl font-bold tracking-wider uppercase bg-gradient-to-r from-[#e848f0] to-[#913bfa] bg-clip-text text-transparent">
              LoLTracker
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <Link
              href="/login"
              className="px-6 py-2 text-[#e2def2] hover:text-[#e848f0] transition-colors tracking-wider uppercase text-sm font-bold"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="relative group overflow-hidden rounded-xl font-bold"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#e848f0] to-[#913bfa] opacity-50 blur group-hover:opacity-75 transition-opacity"></div>
              <div className="relative bg-gradient-to-r from-[#e848f0] to-[#913bfa] px-6 py-2">
                <span className="uppercase tracking-wider text-sm text-[#0b0914]">
                  Criar Conta
                </span>
              </div>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-6 py-24 md:py-32">
        <div className="text-center space-y-8">
          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-tight">
            <span className="block text-[#e2def2]">SEU COACH DE</span>
            <span className="block bg-gradient-to-r from-[#e848f0] to-[#913bfa] bg-clip-text text-transparent">
              LEAGUE OF LEGENDS
            </span>
          </h1>

          {/* Subtitle */}
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-[#9b97ab] leading-relaxed">
            Análise completa das suas partidas com Inteligência Artificial.
            Descubra seus erros, evolua suas estratégias e suba de elo.
          </p>

          {/* CTA Button */}
          <div className="flex justify-center pt-4">
            <Link
              href="/register"
              className="relative group overflow-hidden rounded-2xl transition-transform active:scale-95"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#e848f0] to-[#913bfa] opacity-50 blur-lg group-hover:opacity-75 transition-opacity"></div>
              <div className="relative bg-gradient-to-r from-[#e848f0] to-[#913bfa] px-10 py-5 flex items-center space-x-3">
                <span className="text-xl font-bold uppercase tracking-wider text-[#0b0914]">
                  Começar Agora - Grátis
                </span>
                <TrendingUp className="w-6 h-6 text-[#0b0914]" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Feature 1 */}
          <div className="relative group h-full">
            <div className="absolute inset-0 bg-gradient-to-br from-[#e848f0]/20 to-[#913bfa]/20 rounded-3xl blur opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative h-full bg-[#151226] border border-[#913bfa]/30 rounded-3xl p-8 space-y-4">
              <div className="bg-gradient-to-br from-[#e848f0] to-[#913bfa] p-3 rounded-2xl w-fit">
                <Target className="w-8 h-8 text-[#0b0914]" />
              </div>
              <h3 className="text-xl font-bold uppercase tracking-wider">
                Análise Profunda
              </h3>
              <p className="text-[#9b97ab]">
                5 pilares de análise: Farm, Combate, Dano, Visão e Matchup. Cada
                partida é dissecada pela IA.
              </p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="relative group h-full">
            <div className="absolute inset-0 bg-gradient-to-br from-[#e848f0]/20 to-[#913bfa]/20 rounded-3xl blur opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative h-full bg-[#151226] border border-[#913bfa]/30 rounded-3xl p-8 space-y-4">
              <div className="bg-gradient-to-br from-[#e848f0] to-[#913bfa] p-3 rounded-2xl w-fit">
                <Sparkles className="w-8 h-8 text-[#0b0914]" />
              </div>
              <h3 className="text-xl font-bold uppercase tracking-wider">
                IA Especializada
              </h3>
              <p className="text-[#9b97ab]">
                Dicas personalizadas baseadas no seu matchup, composição e
                estilo de jogo. Como ter um coach 24/7.
              </p>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="relative group h-full">
            <div className="absolute inset-0 bg-gradient-to-br from-[#e848f0]/20 to-[#913bfa]/20 rounded-3xl blur opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative h-full bg-[#151226] border border-[#913bfa]/30 rounded-3xl p-8 space-y-4">
              <div className="bg-gradient-to-br from-[#e848f0] to-[#913bfa] p-3 rounded-2xl w-fit">
                <TrendingUp className="w-8 h-8 text-[#0b0914]" />
              </div>
              <h3 className="text-xl font-bold uppercase tracking-wider">
                Sistema de Level
              </h3>
              <p className="text-[#9b97ab]">
                Ganhe XP, suba de nível e acompanhe sua evolução com gamificação
                inspirada em RPGs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Demo Section */}
      <section className="relative max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
            <span className="bg-gradient-to-r from-[#e848f0] to-[#913bfa] bg-clip-text text-transparent">
              VEJA COMO FUNCIONA
            </span>
          </h2>
          <p className="text-[#9b97ab] text-lg">
            Uma análise completa de cada partida
          </p>
        </div>

        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-[#e848f0]/30 to-[#913bfa]/30 rounded-3xl blur-xl"></div>
          <div className="relative bg-[#151226] border border-[#913bfa]/30 rounded-3xl p-12">
            <div className="aspect-video bg-[#0b0914] rounded-2xl border border-[#913bfa]/20 flex items-center justify-center">
              <div className="text-center space-y-4">
                <Shield className="w-16 h-16 text-[#913bfa] mx-auto" />
                <p className="text-[#9b97ab] text-lg">
                  Dashboard de Análise de Partidas
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="relative max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
            <span className="bg-gradient-to-r from-[#e848f0] to-[#913bfa] bg-clip-text text-transparent">
              ESCOLHA SEU PLANO
            </span>
          </h2>
          <p className="text-[#9b97ab] text-lg">
            Comece grátis, evolua quando quiser
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Free Plan */}
          <div className="relative h-full">
            <div className="relative h-full bg-[#151226] border border-[#913bfa]/30 rounded-3xl p-8 flex flex-col">
              <div>
                <h3 className="text-2xl font-bold uppercase tracking-wider mb-2">
                  FREE
                </h3>
                <div className="flex items-baseline space-x-2">
                  <span className="text-5xl font-black">R$0</span>
                  <span className="text-[#9b97ab]">/mês</span>
                </div>
              </div>

              <ul className="space-y-4 my-8 flex-1">
                <li className="flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-[#10b981] flex-shrink-0 mt-0.5" />
                  <span className="text-[#9b97ab]">5 análises por semana</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-[#10b981] flex-shrink-0 mt-0.5" />
                  <span className="text-[#9b97ab]">
                    Análise básica dos 5 pilares
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-[#10b981] flex-shrink-0 mt-0.5" />
                  <span className="text-[#9b97ab]">
                    Histórico de 10 partidas
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <X className="w-5 h-5 text-[#cf2e3e] flex-shrink-0 mt-0.5" />
                  <span className="text-[#9b97ab] line-through">
                    Dicas da IA (Gemini)
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <X className="w-5 h-5 text-[#cf2e3e] flex-shrink-0 mt-0.5" />
                  <span className="text-[#9b97ab] line-through">
                    Sistema de gamificação completo
                  </span>
                </li>
              </ul>

              <Link
                href="/register"
                className="block w-full text-center bg-[#1f1a2e] border border-[#913bfa]/30 rounded-2xl px-6 py-4 font-bold uppercase tracking-wider hover:border-[#e848f0] transition-colors"
              >
                Começar Grátis
              </Link>
            </div>
          </div>

          {/* Premium Plan */}
          <div className="relative h-full">
            <div className="absolute inset-0 bg-gradient-to-br from-[#e848f0]/30 to-[#913bfa]/30 rounded-3xl blur-xl"></div>
            <div className="relative h-full bg-[#151226] border border-[#e848f0] rounded-3xl p-8 flex flex-col">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <div className="bg-gradient-to-r from-[#e848f0] to-[#913bfa] px-6 py-1 rounded-full">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0b0914]">
                    Popular
                  </span>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold uppercase tracking-wider mb-2 bg-gradient-to-r from-[#e848f0] to-[#913bfa] bg-clip-text text-transparent">
                  PREMIUM
                </h3>
                <div className="flex items-baseline space-x-2">
                  <span className="text-5xl font-black">R$19</span>
                  <span className="text-[#9b97ab]">/mês</span>
                </div>
              </div>

              <ul className="space-y-4 my-8 flex-1">
                <li className="flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-[#10b981] flex-shrink-0 mt-0.5" />
                  <span className="text-[#e2def2]">Análises ilimitadas</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-[#10b981] flex-shrink-0 mt-0.5" />
                  <span className="text-[#e2def2]">
                    Análise completa com IA (Gemini)
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-[#10b981] flex-shrink-0 mt-0.5" />
                  <span className="text-[#e2def2]">
                    Histórico ilimitado salvo em Nuvem
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-[#10b981] flex-shrink-0 mt-0.5" />
                  <span className="text-[#e2def2]">
                    Matchup Teórico e Prático
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-[#10b981] flex-shrink-0 mt-0.5" />
                  <span className="text-[#e2def2]">
                    Sistema de Veredito de Derrota/Vitória
                  </span>
                </li>
              </ul>

              <Link
                href="/register"
                className="relative group overflow-hidden block w-full rounded-2xl transition-transform active:scale-95 mt-auto"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#e848f0] to-[#913bfa] opacity-50 blur group-hover:opacity-75 transition-opacity"></div>
                <div className="relative bg-gradient-to-r from-[#e848f0] to-[#913bfa] px-6 py-4 text-center">
                  <span className="font-bold uppercase tracking-wider text-[#0b0914]">
                    Assinar Premium
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="relative max-w-7xl mx-auto px-6 py-24">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-[#e848f0]/30 to-[#913bfa]/30 rounded-3xl blur-xl"></div>
          <div className="relative bg-[#151226] border border-[#913bfa]/30 rounded-3xl p-12 md:p-16 text-center space-y-6">
            <h2 className="text-3xl md:text-5xl font-black tracking-tight">
              <span className="block text-[#e2def2] mb-2">PRONTO PARA</span>
              <span className="block bg-gradient-to-r from-[#e848f0] to-[#913bfa] bg-clip-text text-transparent">
                EVOLUIR SEU JOGO?
              </span>
            </h2>
            <p className="text-[#9b97ab] text-lg max-w-2xl mx-auto">
              Junte-se a milhares de jogadores que já estão subindo de elo com
              análises inteligentes
            </p>
            <Link
              href="/register"
              className="inline-block relative group overflow-hidden rounded-2xl transition-transform active:scale-95"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#e848f0] to-[#913bfa] opacity-50 blur-lg group-hover:opacity-75 transition-opacity"></div>
              <div className="relative bg-gradient-to-r from-[#e848f0] to-[#913bfa] px-10 py-5">
                <span className="text-xl font-bold uppercase tracking-wider text-[#0b0914]">
                  Criar Conta Grátis
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-[#913bfa]/20 py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-br from-[#e848f0] to-[#913bfa] p-2 rounded-xl">
                <Sparkles className="w-5 h-5 text-[#0b0914]" />
              </div>
              <span className="font-bold tracking-wider uppercase text-sm text-[#9b97ab]">
                LoLTracker 2026
              </span>
            </div>
            <p className="text-[#9b97ab] text-sm md:text-right max-w-lg">
              LoLTracker não é endossado pela Riot Games e não reflete as visões
              ou opiniões da Riot Games ou de qualquer pessoa oficialmente
              envolvida na produção ou gerenciamento de League of Legends.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
