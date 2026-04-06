/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  TrendingUp,
  Skull,
  Trophy,
  Swords,
  RefreshCw,
  Crown,
  Zap,
  Sparkles,
  HelpCircle,
} from "lucide-react";
import toast from "react-hot-toast";

import { api } from "@/src/lib/api";
import { useAuthStore } from "@/src/store/useAuthStore";
import { XpInfoModal } from "@/src/components/ui/XpInfoModal";

export default function DashboardPage() {
  const { user } = useAuthStore();
  const [isSyncing, setIsSyncing] = useState(false);
  const [matches, setMatches] = useState<any[]>([]);
  const [stats, setStats] = useState({
    winRate: 0,
    avgKda: "0",
    avgFarm: "0",
    totalMatches: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  const [isXpModalOpen, setIsXpModalOpen] = useState(false);

  // 1. Busca Histórico Misto (Partidas Analisadas e Pendentes)
  const fetchHistory = async () => {
    try {
      // A nova rota que mescla o JSON bruto com o que já foi analisado
      const response = await api.get("/analyzer/history");
      setMatches(response.data);

      // Recalcula KPIs (Focando apenas nos jogos que a IA já processou ou dados crus)
      if (response.data.length > 0) {
        const wins = response.data.filter((m: any) => m.win).length;
        const totalKills = response.data.reduce(
          (acc: number, m: any) => acc + m.kills,
          0,
        );
        const totalDeaths =
          response.data.reduce((acc: number, m: any) => acc + m.deaths, 0) || 1;
        const totalAssists = response.data.reduce(
          (acc: number, m: any) => acc + m.assists,
          0,
        );

        setStats({
          winRate: Math.round((wins / response.data.length) * 100),
          avgKda: ((totalKills + totalAssists) / totalDeaths).toFixed(2),
          avgFarm: "N/A", // Requerer o cálculo csPerMin que deixei de fora pra simplificar o array
          totalMatches: response.data.length,
        });
      }
    } catch (error) {
      console.error("Erro ao buscar histórico:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  // 2. Sincroniza em Segundos (Só baixa)
  const handleSync = async () => {
    setIsSyncing(true);
    const toastId = toast.loading("Conectando aos servidores da Riot...");

    try {
      // Bate na rota nova que SÓ Sincroniza
      const response = await api.post("/analyzer/sync?count=10");

      if (response.data.newMatchesAdded > 0) {
        toast.success(
          `${response.data.newMatchesAdded} novas partidas encontradas! Clique para gerar análise.`,
          { id: toastId },
        );
      } else {
        toast.success("Histórico já atualizado.", { id: toastId });
      }

      await fetchHistory();
    } catch (error: any) {
      toast.error("Erro de conexão com a Riot. Aguarde e tente novamente.", {
        id: toastId,
      });
    } finally {
      setIsSyncing(false);
    }
  };

  const systemLevel = user?.systemLevel || 1;
  const xpCurrent = user?.systemXp || 0;
  const xpPercentage = (xpCurrent / 100) * 100;

  const getVerdictColor = (type: string) => {
    switch (type) {
      case "POSITIVE":
        return "from-emerald-400 to-emerald-600";
      case "CRITICAL":
        return "from-destructive to-red-900";
      case "WARNING":
        return "from-amber-400 to-orange-600";
      case "COACHING":
        return "from-primary to-secondary";
      default:
        return "from-muted-foreground to-gray-700";
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <RefreshCw className="animate-spin text-primary w-8 h-8" />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-1]">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-primary opacity-[0.03] rounded-full blur-[150px]"></div>
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-secondary opacity-[0.03] rounded-full blur-[150px]"></div>
      </div>

      <div className="flex justify-center py-4">
        <button
          onClick={handleSync}
          disabled={isSyncing}
          className="relative group overflow-hidden rounded-2xl disabled:opacity-50 transition-transform active:scale-95"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-50 blur-xl group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="relative bg-gradient-to-r from-primary to-secondary px-10 py-5 flex items-center space-x-3">
            <RefreshCw
              className={`w-6 h-6 text-background ${isSyncing ? "animate-spin" : ""}`}
            />
            <span className="text-xl font-black uppercase tracking-wider text-background">
              {isSyncing ? "Conectando com a Riot..." : "Sincronizar Partidas"}
            </span>
          </div>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="relative group">
          <div
            className={`absolute inset-0 ${stats.winRate >= 50 ? "bg-gradient-to-br from-primary/30 to-secondary/30" : "bg-destructive/30"} rounded-3xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
          ></div>
          <div className="relative bg-card border border-secondary/30 rounded-3xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                Win Rate Real
              </span>
              <Trophy
                className={`w-6 h-6 ${stats.winRate >= 50 ? "text-primary" : "text-destructive"}`}
              />
            </div>
            <div className="text-4xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {stats.winRate || 0}%
            </div>
            <div className="text-xs font-medium text-muted-foreground mt-2">
              {stats.totalMatches} partidas analisadas
            </div>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/30 rounded-3xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="relative bg-card border border-secondary/30 rounded-3xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                KDA Médio
              </span>
              <Swords className="w-6 h-6 text-primary" />
            </div>
            <div className="text-4xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {stats.avgKda}
            </div>
            <div className="text-xs font-medium text-muted-foreground mt-2">
              Geral das Análises
            </div>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/30 rounded-3xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="relative bg-card border border-secondary/30 rounded-3xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                Farm Médio
              </span>
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <div className="text-4xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {stats.avgFarm}
            </div>
            <div className="text-xs font-medium text-muted-foreground mt-2">
              CS por minuto
            </div>
          </div>
        </div>
      </div>

      {/* Leveling System Integrado */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl blur-xl pointer-events-none"></div>
        <div className="relative bg-card border border-secondary/30 rounded-3xl p-8 shadow-[0_0_30px_rgba(145,59,250,0.15)]">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary opacity-50 blur-md rounded-2xl"></div>
                <div className="relative bg-gradient-to-br from-primary to-secondary p-4 rounded-2xl shadow-neon-purple">
                  <Crown className="w-8 h-8 text-background" />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-black uppercase tracking-wider text-foreground">
                  CAÇADOR LEVEL {systemLevel}
                </h3>
                <p className="text-muted-foreground font-medium text-sm">
                  Analise mais partidas para subir de rank
                </p>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center justify-end gap-2 mb-1">
                <span className="text-sm font-bold text-primary uppercase tracking-wider">
                  XP DO SISTEMA
                </span>
                {/* O Botão de Interrogação */}
                <button
                  onClick={() => setIsXpModalOpen(true)}
                  className="w-5 h-5 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary hover:bg-primary hover:text-background transition-colors"
                  title="Como funciona o XP?"
                >
                  <HelpCircle size={12} strokeWidth={3} />
                </button>
              </div>
              <div className="text-xl font-black text-foreground">
                {xpCurrent} / 100
              </div>
            </div>
          </div>

          {/* BARRA DE XP CORRIGIDA */}
          <div className="relative w-full h-4 bg-muted rounded-full overflow-hidden border border-secondary/20 shadow-inner">
            <div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${xpPercentage}%` }} // Ex: width: '30%'
            >
              {/* Efeito de brilho pulsante dentro da barra cheia */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent w-full h-full animate-[pulse-glow_2s_infinite]"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative bg-card border border-secondary/30 rounded-3xl p-8 shadow-lg">
        <div className="flex items-center space-x-3 mb-6">
          <Zap className="w-6 h-6 text-primary" />
          <h2 className="text-2xl font-black uppercase tracking-wider text-foreground">
            Relatórios da IA
          </h2>
        </div>

        {matches.length === 0 ? (
          <div className="text-center py-10 text-muted-foreground">
            Você ainda não analisou nenhuma partida. Clique em
            &rdquo;Sincronizar Partidas&rdquo; e veja a magia acontecer!
          </div>
        ) : (
          <div className="space-y-4">
            {matches.map((match) => {
              const isWin = match.win;
              const isAnalyzed = match.isAnalyzed;

              return (
                <Link
                  key={match.matchId}
                  href={`/dashboard/match/${match.matchId}`}
                  className="block group"
                >
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative bg-muted border border-secondary/10 rounded-2xl p-4 group-hover:border-primary/50 transition-colors shadow-inner">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex items-center space-x-4 min-w-[200px]">
                          <div className="relative">
                            <img
                              src={`https://ddragon.leagueoflegends.com/cdn/14.5.1/img/champion/${match.championName}.png`}
                              alt={match.championName}
                              className="w-16 h-16 rounded-xl border-2 border-secondary/50 shadow-md"
                            />
                            <div
                              className={`absolute -bottom-2 -right-2 ${isWin ? "bg-emerald-500" : "bg-destructive"} rounded-full p-1.5 shadow-lg border-2 border-muted`}
                            >
                              {isWin ? (
                                <Trophy className="w-3 h-3 text-background" />
                              ) : (
                                <Skull className="w-3 h-3 text-foreground" />
                              )}
                            </div>
                          </div>
                          <div>
                            <h3 className="text-lg font-bold text-foreground">
                              {match.championName}
                            </h3>
                            <div className="flex items-center space-x-2 text-sm font-bold">
                              <span
                                className={
                                  isWin
                                    ? "text-emerald-400"
                                    : "text-destructive"
                                }
                              >
                                {isWin ? "VITÓRIA" : "DERROTA"}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center space-x-8 justify-center flex-1">
                          <div className="text-center">
                            <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                              KDA
                            </div>
                            <div className="text-foreground font-black text-lg">{`${match.kills}/${match.deaths}/${match.assists}`}</div>
                          </div>
                          <div className="text-center">
                            <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                              CS
                            </div>
                            <div className="text-foreground font-black text-lg">
                              {match.cs}
                            </div>
                          </div>
                        </div>

                        {/* Badge Inteligente: Analisado ou Pendente */}
                        <div className="relative min-w-[160px] flex justify-end">
                          {isAnalyzed && match.verdict ? (
                            <>
                              <div
                                className={`absolute inset-0 bg-gradient-to-r ${getVerdictColor(match.verdict.type)} opacity-50 blur rounded-xl`}
                              ></div>
                              <div
                                className={`relative bg-gradient-to-r ${getVerdictColor(match.verdict.type)} px-4 py-2 rounded-xl shadow-lg border border-white/10`}
                              >
                                <span className="text-xs font-black uppercase tracking-wider text-background drop-shadow-sm truncate max-w-[120px] block">
                                  {match.verdict.title.replace(
                                    "Veredito: ",
                                    "",
                                  )}
                                </span>
                              </div>
                            </>
                          ) : (
                            <div className="relative bg-muted-foreground/20 px-4 py-2 rounded-xl border border-muted-foreground/30 border-dashed">
                              <span className="text-xs font-black uppercase tracking-wider text-muted-foreground drop-shadow-sm flex items-center gap-2">
                                <Sparkles size={14} /> ANALISAR IA
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
      <XpInfoModal
        isOpen={isXpModalOpen}
        onClose={() => setIsXpModalOpen(false)}
      />
    </div>
  );
}
