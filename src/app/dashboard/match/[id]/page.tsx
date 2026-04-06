/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Sparkles,
  Trophy,
  Skull,
  TrendingUp,
  AlertTriangle,
  Zap,
  Target,
  Eye,
  Coins,
  Shield,
  Flame,
  Loader2,
  Swords,
} from "lucide-react";

import { api } from "@/src/lib/api";
import { useAuthStore } from "@/src/store/useAuthStore";

// O Next.js 15 exige que os params sejam tipados como Promise
interface PageProps {
  params: Promise<{ id: string }>;
}

export default function MatchAnalysisPage({ params }: PageProps) {
  // O hook 'use' do React desenrola a Promise da URL
  const resolvedParams = use(params);
  const matchId = resolvedParams.id;

  const updateUser = useAuthStore((state) => state.updateUser);

  const [matchData, setMatchData] = useState<any>(null);
  const [rawMatch, setRawMatch] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMatchDetails = async () => {
      try {
        // Bate na rota atualizada que devolve { analysis, user }
        const response = await api.get(`/analyzer/process/${matchId}`);

        // 1. Desenha a análise na tela
        setMatchData(response.data.analysis);
        setRawMatch(response.data.rawMatch);

        // 2. INJEÇÃO DE XP! O Zustand agora sabe que você ganhou 30 XP de Hard Carry
        if (response.data.user) {
          updateUser(response.data.user);
        }
      } catch (err: any) {
        setError("Partida não encontrada ou erro na geração da IA.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchMatchDetails();
  }, [matchId, updateUser]);

  if (isLoading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center animate-in fade-in duration-500 h-64">
        <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
        <p className="text-muted-foreground font-bold tracking-widest uppercase">
          Decodificando Análise Neural...
        </p>
      </div>
    );
  }

  if (error || !matchData) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center animate-in fade-in duration-500 h-64">
        <h1 className="text-2xl font-black uppercase tracking-widest mb-4 text-destructive">
          {error}
        </h1>
        <Link
          href="/dashboard"
          className="text-primary font-bold hover:text-secondary transition-colors"
        >
          Voltar ao Dashboard
        </Link>
      </div>
    );
  }

  // --- TRATAMENTO DOS DADOS REAIS DO BACKEND ---
  const isWin = matchData.win;

  // Encontra o Veredito (Pilar 6) - Geralmente é o último insight que colocamos no backend
  const verdictInsight =
    matchData.insights.find((i: any) => i.title.includes("Veredito")) ||
    matchData.insights[0];

  // Encontra a Análise da IA (Gemini - Pilar 5)
  const aiInsight =
    matchData.insights.find((i: any) => i.title.includes("Duelo de Rota")) ||
    matchData.insights.find((i: any) => i.title.includes("Análise da IA"));

  // Filtra os insights normais (Os 4 primeiros pilares)
  // ... Filtros dos insights ...
  const globalInsight = matchData.insights.find((i: any) =>
    i.title.includes("Revisão Macro"),
  );
  const regularInsights = matchData.insights.filter(
    (i: any) =>
      i.title !== verdictInsight?.title &&
      i.title !== aiInsight?.title &&
      i.title !== globalInsight?.title,
  );

  // Separa os 10 jogadores em Time Azul (100) e Time Vermelho (200)
  const teamBlue =
    rawMatch?.info?.participants?.filter((p: any) => p.teamId === 100) || [];
  const teamRed =
    rawMatch?.info?.participants?.filter((p: any) => p.teamId === 200) || [];

  const getVerdictStyles = (type: string) => {
    switch (type) {
      case "POSITIVE":
        return {
          border: "border-emerald-500",
          bg: "bg-emerald-500/10",
          gradient: "from-emerald-400 to-emerald-600",
          icon: Trophy,
          glow: "bg-emerald-500",
        };
      case "CRITICAL":
        return {
          border: "border-destructive",
          bg: "bg-destructive/10",
          gradient: "from-destructive to-red-900",
          icon: Skull,
          glow: "bg-destructive",
        };
      case "WARNING":
        return {
          border: "border-amber-500",
          bg: "bg-amber-500/10",
          gradient: "from-amber-400 to-orange-600",
          icon: AlertTriangle,
          glow: "bg-amber-500",
        };
      case "COACHING":
        return {
          border: "border-primary",
          bg: "bg-primary/10",
          gradient: "from-primary to-secondary",
          icon: Sparkles,
          glow: "bg-primary",
        };
      default:
        return {
          border: "border-muted-foreground",
          bg: "bg-muted-foreground/10",
          gradient: "from-muted-foreground to-gray-700",
          icon: TrendingUp,
          glow: "bg-muted-foreground",
        };
    }
  };

  const getPillarStyles = (type: string) => {
    switch (type) {
      case "POSITIVE":
        return {
          border: "border-emerald-500/50",
          icon: "text-emerald-500",
          glow: "from-emerald-500/20 to-emerald-700/20",
          dot: "bg-emerald-500",
        };
      case "CRITICAL":
        return {
          border: "border-destructive/50",
          icon: "text-destructive",
          glow: "from-destructive/20 to-red-900/20",
          dot: "bg-destructive",
        };
      case "WARNING":
        return {
          border: "border-amber-500/50",
          icon: "text-amber-500",
          glow: "from-amber-500/20 to-orange-600/20",
          dot: "bg-amber-500",
        };
      case "NEGATIVE":
        return {
          border: "border-red-400/50",
          icon: "text-red-400",
          glow: "from-red-400/20 to-red-600/20",
          dot: "bg-red-400",
        };
      case "COACHING":
        return {
          border: "border-primary/50",
          icon: "text-primary",
          glow: "from-primary/20 to-secondary/20",
          dot: "bg-primary",
        };
      default:
        return {
          border: "border-muted-foreground/50",
          icon: "text-muted-foreground",
          glow: "from-muted-foreground/20 to-gray-700/20",
          dot: "bg-muted-foreground",
        };
    }
  };

  const getIconForTitle = (title: string) => {
    if (title.includes("Economia") || title.includes("Farm")) return Coins;
    if (
      title.includes("Combate") ||
      title.includes("Cara ou Coroa") ||
      title.includes("Isolado")
    )
      return Flame;
    if (
      title.includes("Dano") ||
      title.includes("Muralha") ||
      title.includes("Impacto") ||
      title.includes("Objetivos")
    )
      return Target;
    if (
      title.includes("Visão") ||
      title.includes("Pinks") ||
      title.includes("Mapa")
    )
      return Eye;
    return Zap;
  };

  const verdictStyles = getVerdictStyles(verdictInsight?.type || "COACHING");
  const VerdictIcon = verdictStyles.icon;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-1]">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-primary opacity-[0.03] rounded-full blur-[150px]"></div>
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-secondary opacity-[0.03] rounded-full blur-[150px]"></div>
      </div>

      <div className="flex items-center -mt-4">
        <Link
          href="/dashboard"
          className="inline-flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors font-bold uppercase tracking-wider text-sm"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Voltar ao Histórico</span>
        </Link>
      </div>

      {/* Header Profile da Partida */}
      <div
        className={`relative overflow-hidden rounded-3xl border shadow-lg ${isWin ? "border-emerald-500/30" : "border-destructive/30"}`}
      >
        <div
          className={`absolute inset-0 ${isWin ? "bg-gradient-to-r from-emerald-500/10 to-transparent" : "bg-gradient-to-r from-destructive/10 to-transparent"}`}
        ></div>
        <div className="relative bg-card/80 backdrop-blur-sm p-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center space-x-6">
              <img
                src={`https://ddragon.leagueoflegends.com/cdn/14.5.1/img/champion/${matchData.championName}.png`}
                alt={matchData.championName}
                className="w-24 h-24 rounded-2xl border-4 border-secondary shadow-neon-purple object-cover"
              />
              <div>
                <h1 className="text-4xl font-black uppercase tracking-wider text-foreground mb-2">
                  {matchData.championName}
                </h1>
                <div className="flex items-center space-x-4 text-lg font-bold">
                  <span
                    className={isWin ? "text-emerald-400" : "text-destructive"}
                  >
                    {isWin ? "VITÓRIA" : "DERROTA"}
                  </span>
                  <span className="text-muted-foreground">•</span>
                  <span className="text-muted-foreground font-mono text-sm tracking-widest">
                    {matchId}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-1">
                  KDA
                </div>
                <div className="text-2xl font-black text-foreground">
                  {matchData.metrics.kills}/{matchData.metrics.deaths}/
                  {matchData.metrics.assists}
                </div>
              </div>
              <div className="text-center">
                <div className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-1">
                  Farm
                </div>
                <div className="text-2xl font-black text-foreground">
                  {matchData.metrics.csPerMin}{" "}
                  <span className="text-sm text-muted-foreground">/m</span>
                </div>
              </div>
              <div className="text-center">
                <div className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-1">
                  Dano / Min
                </div>
                <div className="text-2xl font-black text-foreground">
                  {matchData.metrics.damagePerMinute}
                </div>
              </div>
              <div className="text-center">
                <div className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-1">
                  Visão
                </div>
                <div className="text-2xl font-black text-foreground">
                  {matchData.metrics.visionScore}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Verdict Banner (Pilar 6 - Culpado ou Inocente) */}
      {verdictInsight && (
        <div className="relative">
          <div
            className={`absolute inset-0 ${verdictStyles.glow} opacity-20 blur-xl rounded-3xl animate-pulse`}
          ></div>
          <div
            className={`relative ${verdictStyles.bg} border-2 ${verdictStyles.border} rounded-3xl p-8 shadow-2xl`}
          >
            <div className="flex flex-col md:flex-row items-center md:space-x-6 gap-6 text-center md:text-left">
              <div className="relative shrink-0">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${verdictStyles.gradient} opacity-50 blur-lg rounded-2xl`}
                ></div>
                <div
                  className={`relative bg-gradient-to-br ${verdictStyles.gradient} p-5 rounded-2xl shadow-lg`}
                >
                  <VerdictIcon className="w-12 h-12 text-background" />
                </div>
              </div>
              <div className="flex-1">
                <h2
                  className={`text-3xl font-black uppercase tracking-wider mb-3 bg-gradient-to-r ${verdictStyles.gradient} bg-clip-text text-transparent`}
                >
                  {verdictInsight.title}
                </h2>
                <p className="text-foreground text-lg leading-relaxed font-medium">
                  {verdictInsight.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Placar Completo (Os 10 Jogadores) */}
      {rawMatch && (
        <div className="relative bg-card border border-border rounded-3xl p-6 md:p-8 shadow-lg">
          <h3 className="text-xl font-black uppercase tracking-wider text-foreground mb-6 flex items-center gap-2">
            <Swords className="text-primary" /> Placar Geral da Partida
          </h3>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            {/* TIME AZUL (Esquerda) */}
            <div className="space-y-2">
              <div className="flex justify-between items-center mb-3 px-2">
                <span className="text-sm font-bold text-blue-400 uppercase tracking-widest">
                  Time Azul
                </span>
                <span className="text-xs font-bold text-muted-foreground uppercase">
                  KDA / Dano / CS
                </span>
              </div>
              <div className="space-y-1">
                {teamBlue.map((p: any, idx: number) => {
                  const isMe = p.championName === matchData.championName; // Destaca o seu campeão
                  return (
                    <div
                      key={idx}
                      className={`flex items-center justify-between p-2 rounded-xl transition-colors ${isMe ? "bg-primary/20 border border-primary/30" : "bg-background hover:bg-muted"}`}
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={`https://ddragon.leagueoflegends.com/cdn/14.5.1/img/champion/${p.championName}.png`}
                          alt={p.championName}
                          className="w-8 h-8 rounded-md border border-border"
                        />
                        <div>
                          <p
                            className={`text-sm font-bold ${isMe ? "text-primary" : "text-foreground"}`}
                          >
                            {p.championName}
                          </p>
                          <p className="text-[10px] text-muted-foreground uppercase">
                            {p.teamPosition || "ROAMER"}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-right">
                        <span className="text-sm font-black w-16">
                          {p.kills}/{p.deaths}/{p.assists}
                        </span>
                        <span className="text-xs text-muted-foreground w-12">
                          {(p.totalDamageDealtToChampions / 1000).toFixed(1)}k
                        </span>
                        <span className="text-xs text-muted-foreground w-8">
                          {p.totalMinionsKilled + p.neutralMinionsKilled}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* TIME VERMELHO (Direita) */}
            <div className="space-y-2">
              <div className="flex justify-between items-center mb-3 px-2">
                <span className="text-sm font-bold text-red-400 uppercase tracking-widest">
                  Time Vermelho
                </span>
                <span className="text-xs font-bold text-muted-foreground uppercase hidden xl:block">
                  KDA / Dano / CS
                </span>
              </div>
              <div className="space-y-1">
                {teamRed.map((p: any, idx: number) => {
                  const isMe = p.championName === matchData.championName;
                  return (
                    <div
                      key={idx}
                      className={`flex items-center justify-between p-2 rounded-xl transition-colors ${isMe ? "bg-primary/20 border border-primary/30" : "bg-background hover:bg-muted"}`}
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={`https://ddragon.leagueoflegends.com/cdn/14.5.1/img/champion/${p.championName}.png`}
                          alt={p.championName}
                          className="w-8 h-8 rounded-md border border-border"
                        />
                        <div>
                          <p
                            className={`text-sm font-bold ${isMe ? "text-primary" : "text-foreground"}`}
                          >
                            {p.championName}
                          </p>
                          <p className="text-[10px] text-muted-foreground uppercase">
                            {p.teamPosition || "ROAMER"}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-right">
                        <span className="text-sm font-black w-16">
                          {p.kills}/{p.deaths}/{p.assists}
                        </span>
                        <span className="text-xs text-muted-foreground w-12">
                          {(p.totalDamageDealtToChampions / 1000).toFixed(1)}k
                        </span>
                        <span className="text-xs text-muted-foreground w-8">
                          {p.totalMinionsKilled + p.neutralMinionsKilled}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ANÁLISE MACRO GERAL DA IA (O Foco em Melhoria) */}
      {globalInsight && (
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-3xl blur-xl pointer-events-none"></div>
          <div className="relative bg-card border-l-4 border-primary rounded-3xl p-8 shadow-lg">
            <h3 className="text-sm font-bold uppercase tracking-widest text-primary mb-3 flex items-center gap-2">
              <Target size={18} /> O Que Você Pode Melhorar (Macro Game)
            </h3>
            <p className="text-foreground leading-relaxed text-lg font-medium whitespace-pre-line">
              {globalInsight.description}
            </p>
          </div>
        </div>
      )}

      {/* AI Analysis (Pilar 5 - Gemini AI) */}
      {aiInsight && (
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/30 rounded-3xl blur-xl pointer-events-none"></div>
          <div className="relative bg-card border-2 border-secondary/50 rounded-3xl p-8 shadow-[0_0_30px_rgba(145,59,250,0.15)]">
            <div className="flex items-center space-x-3 mb-6 pb-6 border-b border-border">
              <Sparkles className="w-8 h-8 text-primary animate-pulse" />
              <h2 className="text-2xl md:text-3xl font-black uppercase tracking-wider bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {aiInsight.title}
              </h2>
            </div>

            {/* O Texto mágico gerado pelo Gemini */}
            <div className="pt-2">
              <h3 className="text-sm font-bold uppercase tracking-widest text-secondary mb-4 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-secondary shadow-neon-purple"></div>
                Veredito do Coach IA
              </h3>
              <p className="text-foreground leading-relaxed text-lg pl-5 border-l-2 border-secondary/30 font-medium whitespace-pre-line">
                {aiInsight.description}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Pillars Grid (Os 4 Pilares Iniciais) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {regularInsights.map((pillar: any, index: number) => {
          const styles = getPillarStyles(pillar.type);
          const IconComponent = getIconForTitle(pillar.title);

          return (
            <div key={index} className="relative group h-full">
              <div
                className={`absolute inset-0 bg-gradient-to-br ${styles.glow} rounded-3xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
              ></div>
              <div
                className={`relative h-full bg-card border ${styles.border} rounded-3xl p-8 shadow-lg flex flex-col`}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <div
                      className={`p-2 rounded-xl bg-background border ${styles.border}`}
                    >
                      <IconComponent className={`w-6 h-6 ${styles.icon}`} />
                    </div>
                    <h3 className="text-lg font-bold uppercase tracking-wider text-foreground">
                      {pillar.title}
                    </h3>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed font-medium">
                  {pillar.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
