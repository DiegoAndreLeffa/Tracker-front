"use client";

import { X, Trophy, Skull, Flame, TrendingUp } from "lucide-react";

interface XpInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function XpInfoModal({ isOpen, onClose }: XpInfoModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      {/* Overlay Escuro com Blur */}
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal Card */}
      <div className="relative w-full max-w-lg bg-card border border-secondary/30 rounded-3xl shadow-[0_0_50px_rgba(145,59,250,0.15)] overflow-hidden animate-in zoom-in-95 duration-300">
        {/* Glow de fundo */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-32 bg-gradient-to-b from-secondary/20 to-transparent pointer-events-none"></div>

        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border relative z-10">
          <h2 className="text-xl font-black uppercase tracking-wider text-foreground flex items-center gap-2">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Sistema de XP
            </span>
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-xl transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 relative z-10">
          <p className="text-muted-foreground text-sm font-medium leading-relaxed">
            Sua evolução no <strong className="text-foreground">Tracker</strong>{" "}
            depende do desempenho real nas suas partidas. Toda vez que a IA
            analisa um jogo, você recebe XP baseado no Veredito final:
          </p>

          <div className="space-y-3">
            {/* Hard Carry */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
              <div className="flex items-center gap-3">
                <Trophy className="w-5 h-5 text-emerald-400" />
                <span className="font-bold text-foreground uppercase tracking-wider text-sm">
                  Hard Carry / MVP
                </span>
              </div>
              <span className="font-black text-emerald-400">+30 XP</span>
            </div>

            {/* Vitória Comum */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-primary/10 border border-primary/20">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-5 h-5 text-primary" />
                <span className="font-bold text-foreground uppercase tracking-wider text-sm">
                  Vitória Coletiva
                </span>
              </div>
              <span className="font-black text-primary">+20 XP</span>
            </div>

            {/* Derrota com Honra */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/10 border border-secondary/20">
              <div className="flex items-center gap-3">
                <Flame className="w-5 h-5 text-secondary" />
                <span className="font-bold text-foreground uppercase tracking-wider text-sm">
                  1v9 Injusto (Jogou Muito)
                </span>
              </div>
              <span className="font-black text-secondary">+15 XP</span>
            </div>

            {/* Outros Casos (Carregado/Derrota Comum) */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-muted border border-border">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-muted-foreground ml-1.5"></div>
                <span className="font-bold text-muted-foreground uppercase tracking-wider text-sm">
                  Partida na Média
                </span>
              </div>
              <span className="font-black text-muted-foreground">+10 XP</span>
            </div>

            {/* Peso Morto */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-destructive/10 border border-destructive/20">
              <div className="flex items-center gap-3">
                <Skull className="w-5 h-5 text-destructive" />
                <span className="font-bold text-foreground uppercase tracking-wider text-sm">
                  Peso Morto (Afundou)
                </span>
              </div>
              <span className="font-black text-destructive">+5 XP</span>
            </div>
          </div>

          <div className="bg-primary/5 p-4 rounded-xl border border-primary/10 text-center">
            <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">
              <span className="text-primary font-black">100 XP</span> = 1 Level
              Up
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
