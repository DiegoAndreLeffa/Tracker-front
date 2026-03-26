import {
  Target,
  Swords,
  Eye,
  TrendingUp,
  Flame,
  Search,
  Bell,
} from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-solo-bg p-4 md:p-8 font-sans">
      {/* NAVEGAÇÃO TOPO */}
      <nav className="flex items-center justify-between bg-solo-card px-6 py-4 rounded-3xl mb-8 border border-solo-neonPurple/20">
        <div className="flex items-center gap-8">
          <h1 className="text-2xl font-black italic tracking-wider text-transparent bg-clip-text bg-solo-gradient drop-shadow-md">
            LoLTracker
          </h1>
          <div className="hidden md:flex gap-6 text-solo-textDark font-medium">
            <span className="text-solo-textLight cursor-pointer">
              Dashboard
            </span>
            <span className="cursor-pointer hover:text-solo-textLight transition">
              Histórico
            </span>
            <span className="cursor-pointer hover:text-solo-textLight transition">
              Evolução
            </span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-solo-bg px-4 py-2 rounded-full flex items-center gap-2 border border-solo-textDark/30">
            <Search size={16} className="text-solo-textDark" />
            <input
              type="text"
              placeholder="Buscar Invocador..."
              className="bg-transparent border-none outline-none text-sm text-solo-textLight w-32"
            />
          </div>
          <div className="w-10 h-10 rounded-full bg-solo-gradient p-[2px]">
            <div className="w-full h-full bg-solo-bg rounded-full flex items-center justify-center">
              <Bell size={18} className="text-solo-textLight" />
            </div>
          </div>
        </div>
      </nav>

      {/* GRID PRINCIPAL */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* COLUNA ESQUERDA */}
        <div className="space-y-6">
          {/* CARD DO JOGADOR (Solo Leveling System) */}
          <div className="bg-solo-card rounded-3xl p-6 border border-solo-textDark/10">
            <h2 className="text-2xl font-bold uppercase tracking-wider mb-6 text-white">
              Sistema de <br />
              <span className="text-transparent bg-clip-text bg-solo-gradient">
                Evolução
              </span>
            </h2>

            <div className="flex items-center gap-6 mb-8">
              {/* Avatar com Glow */}
              <div className="relative w-24 h-24 rounded-full bg-solo-gradient p-1 shadow-neon-pink">
                <img
                  src="https://ddragon.leagueoflegends.com/cdn/14.5.1/img/profileicon/6383.png"
                  alt="Avatar"
                  className="w-full h-full rounded-full object-cover border-2 border-solo-bg"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Faker</h3>
                <p className="text-solo-textDark text-sm">Nível 403</p>
                <div className="mt-2 inline-block bg-solo-bg px-3 py-1 rounded-full text-xs font-bold text-solo-neonPink border border-solo-neonPink/30 shadow-neon-pink">
                  Rumo ao Mestre
                </div>
              </div>
            </div>

            {/* XP Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-solo-textDark">
                <span>0 LP</span>
                <span>Experiência da Ranqueada</span>
                <span>100 LP</span>
              </div>
              <div className="h-3 w-full bg-solo-bg rounded-full overflow-hidden">
                <div className="h-full bg-solo-gradient w-[75%] shadow-neon-purple rounded-full"></div>
              </div>
            </div>
          </div>

          {/* SKILL TRACKER */}
          <div className="bg-solo-card rounded-3xl p-6 border border-solo-textDark/10">
            <h3 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">
              Métricas Chave
            </h3>
            <div className="space-y-5">
              <SkillBar
                icon={<Target size={18} />}
                name="Dano p/ Ouro"
                percent="85%"
                color="bg-solo-neonPink"
              />
              <SkillBar
                icon={<Eye size={18} />}
                name="Placar de Visão"
                percent="40%"
                color="bg-solo-neonPurple"
              />
              <SkillBar
                icon={<Swords size={18} />}
                name="Sobrevivência"
                percent="65%"
                color="bg-solo-textDark"
              />
              <SkillBar
                icon={<TrendingUp size={18} />}
                name="Early Game"
                percent="90%"
                color="bg-solo-gradient"
              />
            </div>
          </div>
        </div>

        {/* COLUNA MEIO E DIREITA */}
        <div className="lg:col-span-2 space-y-6">
          {/* GRÁFICOS TOPO */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* GRÁFICO 1 */}
            <div className="bg-solo-card rounded-3xl p-6 border border-solo-textDark/10 flex flex-col justify-between">
              <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-6">
                Desempenho (Últimas 5)
              </h3>
              <div className="flex items-end justify-between h-40 gap-2">
                {/* Barras Mockadas inspiradas no design */}
                <Bar height="h-[40%]" active={false} />
                <Bar height="h-[60%]" active={false} />
                <Bar height="h-[30%]" active={false} />
                <Bar height="h-[90%]" active={true} />
                <Bar height="h-[75%]" active={true} />
              </div>
              <div className="flex justify-between mt-4 text-xs font-bold text-solo-textDark">
                <span>Derrota</span>
                <span className="text-solo-neonPink">Vitória</span>
              </div>
            </div>

            {/* OBJETIVO CIRCULAR */}
            <div className="bg-solo-card rounded-3xl p-6 border border-solo-textDark/10 flex items-center justify-center relative overflow-hidden">
              <div className="absolute top-6 left-6">
                <h3 className="text-lg font-bold text-white uppercase tracking-wider">
                  Taxa de Vitória
                </h3>
              </div>
              {/* Círculo (Simulando SVG para manter simples) */}
              <div className="relative w-40 h-40 rounded-full border-8 border-solo-bg flex items-center justify-center mt-6">
                <div className="absolute inset-0 rounded-full border-8 border-solo-neonPink border-t-transparent border-l-transparent rotate-45 shadow-neon-pink"></div>
                <div className="text-center">
                  <span className="block text-3xl font-black text-white">
                    68%
                  </span>
                  <span className="text-xs text-solo-textDark">Win Rate</span>
                </div>
              </div>
            </div>
          </div>

          {/* ÚLTIMAS PARTIDAS (Marketplace style) */}
          <div className="bg-solo-card rounded-3xl p-6 border border-solo-textDark/10">
            <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-6">
              Últimas Análises de IA
            </h3>
            <div className="space-y-4">
              <MatchRow
                champ="Jinx"
                kda="12 / 7 / 11"
                result="Vitória"
                type="Carregou"
              />
              <MatchRow
                champ="Ashe"
                kda="3 / 4 / 15"
                result="Vitória"
                type="Utilidade"
              />
              <MatchRow
                champ="Yasuo"
                kda="2 / 10 / 4"
                result="Derrota"
                type="Peso Morto"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// COMPONENTES AUXILIARES PARA DEIXAR O CÓDIGO LIMPO

function SkillBar({
  icon,
  name,
  percent,
  color,
}: {
  icon: React.ReactNode;
  name: string;
  percent: string;
  color: string;
}) {
  return (
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 rounded-full bg-solo-bg flex items-center justify-center text-solo-neonPink border border-solo-neonPink/20">
        {icon}
      </div>
      <div className="flex-1">
        <div className="flex justify-between text-sm font-bold mb-1">
          <span className="text-white">{name}</span>
          <span className="text-solo-textDark">{percent}</span>
        </div>
        <div className="h-2 w-full bg-solo-bg rounded-full overflow-hidden">
          <div
            className={`h-full ${color} rounded-full`}
            style={{ width: percent }}
          ></div>
        </div>
      </div>
    </div>
  );
}

function Bar({ height, active }: { height: string; active: boolean }) {
  return (
    <div className="w-full flex flex-col items-center gap-2 group cursor-pointer">
      <div
        className={`w-full rounded-t-lg transition-all duration-300 ${height} ${active ? "bg-solo-neonPink shadow-neon-pink" : "bg-solo-textDark/20 group-hover:bg-solo-neonPurple/50"}`}
      ></div>
    </div>
  );
}

function MatchRow({
  champ,
  kda,
  result,
  type,
}: {
  champ: string;
  kda: string;
  result: string;
  type: string;
}) {
  const isWin = result === "Vitória";
  return (
    <div className="flex items-center justify-between p-4 rounded-2xl bg-solo-bg hover:bg-solo-cardHover transition border border-transparent hover:border-solo-neonPurple/30 cursor-pointer">
      <div className="flex items-center gap-4">
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg ${isWin ? "bg-solo-neonPink/20 text-solo-neonPink" : "bg-red-500/20 text-red-500"}`}
        >
          {champ[0]}
        </div>
        <div>
          <h4 className="font-bold text-white">{champ}</h4>
          <p className="text-xs text-solo-textDark">{result}</p>
        </div>
      </div>
      <div className="text-center hidden md:block">
        <p className="font-bold text-solo-textLight tracking-wider">{kda}</p>
        <p className="text-xs text-solo-textDark">KDA</p>
      </div>
      <div className="text-right">
        <span
          className={`px-3 py-1 rounded-full text-xs font-bold ${isWin ? "bg-solo-neonPurple/20 text-solo-neonPurple border border-solo-neonPurple/30" : "bg-solo-textDark/20 text-solo-textDark"}`}
        >
          {type}
        </span>
      </div>
    </div>
  );
}
