/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  History,
  TrendingUp,
  LogOut,
  Sparkles,
  RefreshCw,
} from "lucide-react";

import { useAuthStore } from "@/src/store/useAuthStore";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, isAuthenticated, isLoading, logout } = useAuthStore();

  // Proteção de Rota: Se não tá logado, chuta pro /login
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, isLoading, router]);

  const handleLogout = () => {
    logout();
    localStorage.removeItem("tracker_token");
    localStorage.removeItem("tracker_user_storage");
    router.push("/login");
  };

  // Enquanto verifica o Zustand, mostra tela preta
  if (isLoading || !isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <RefreshCw className="animate-spin text-primary w-8 h-8" />
      </div>
    );
  }

  // Foto de Perfil da Riot (Ou placeholder se falhar)
  const profileIconUrl = user?.riotAccount?.profileIconId
    ? `https://ddragon.leagueoflegends.com/cdn/14.5.1/img/profileicon/${user.riotAccount.profileIconId}.png`
    : `https://ddragon.leagueoflegends.com/cdn/14.5.1/img/profileicon/29.png`;

  const navLinks = [
    { name: "Painel", href: "/dashboard", icon: LayoutDashboard },
    { name: "Histórico", href: "/dashboard/history", icon: History },
    { name: "Evolução", href: "/dashboard/evolution", icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen w-full bg-background flex font-sans selection:bg-secondary selection:text-foreground">
      {/* SIDEBAR (Desktop) */}
      <aside className="hidden lg:flex w-64 flex-col bg-card border-r border-border h-screen sticky top-0 z-40">
        {/* Logo */}
        <div className="h-20 flex items-center px-8 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-primary to-secondary p-2 rounded-xl shadow-neon-pink">
              <Sparkles className="w-5 h-5 text-background" />
            </div>
            <span className="text-xl font-black italic tracking-widest uppercase bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Tracker
            </span>
          </div>
        </div>

        {/* Menu Links */}
        <nav className="flex-1 py-8 px-4 space-y-2">
          <p className="px-4 text-xs font-bold text-muted-foreground uppercase tracking-wider mb-4">
            Menu Principal
          </p>

          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            const Icon = link.icon;

            return (
              <Link
                key={link.name}
                href={link.href}
                className={`flex items-center space-x-3 px-4 py-3 rounded-xl font-bold transition-all ${
                  isActive
                    ? "bg-primary/10 text-primary border border-primary/30 shadow-inner"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? "text-primary" : ""}`} />
                <span>{link.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-border">
          <button
            onClick={handleLogout}
            className="flex items-center w-full space-x-3 px-4 py-3 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-xl transition-colors font-bold uppercase tracking-wider text-sm"
          >
            <LogOut className="w-5 h-5" />
            <span>Desconectar</span>
          </button>
        </div>
      </aside>

      {/* ÁREA PRINCIPAL (Top Navbar + Conteúdo) */}
      <div className="flex-1 flex flex-col min-h-screen relative overflow-x-hidden">
        {/* TOP NAVBAR */}
        <header className="h-20 bg-background/80 backdrop-blur-md border-b border-border sticky top-0 z-50 px-6 lg:px-10 flex items-center justify-between">
          {/* Saudação (Esconde no mobile) */}
          <div className="hidden md:block">
            <h2 className="text-xl font-bold text-foreground uppercase tracking-wider">
              Salve,{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {user?.riotAccount?.gameName || "Caçador"}
              </span>
            </h2>
            <p className="text-xs text-muted-foreground font-black uppercase tracking-widest">
              Nível {user?.riotAccount?.summonerLevel || "?"}
            </p>
          </div>

          {/* Logo Mobile */}
          <div className="lg:hidden flex items-center space-x-2">
            <div className="bg-gradient-to-br from-primary to-secondary p-1.5 rounded-lg shadow-neon-pink">
              <Sparkles className="w-4 h-4 text-background" />
            </div>
            <span className="text-lg font-black italic tracking-widest uppercase bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Tracker
            </span>
          </div>

          {/* Lado Direito Top Navbar */}
          <div className="flex items-center space-x-6">
            {/* Botão Placeholder no Topo */}
            <button className="hidden sm:flex items-center space-x-2 bg-muted border border-border px-4 py-2 rounded-full text-sm font-bold text-muted-foreground hover:border-primary hover:text-primary transition-colors uppercase tracking-wider">
              <TrendingUp className="w-4 h-4" />
              <span>Plano Premium</span>
            </button>

            {/* Perfil do Jogador */}
            <div className="flex items-center space-x-3 pl-6 border-l border-border">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-foreground uppercase tracking-wider">
                  {user?.riotAccount?.gameName || "Usuário"}
                </p>
                <p className="text-xs text-secondary font-black uppercase tracking-widest">
                  #{user?.riotAccount?.tagLine || "BR1"}
                </p>
              </div>
              <div className="relative w-10 h-10 rounded-full p-[2px] bg-gradient-to-br from-primary to-secondary shadow-neon-purple">
                <img
                  src={profileIconUrl}
                  alt="Profile"
                  className="w-full h-full rounded-full object-cover border-2 border-background"
                />
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 lg:p-10 relative">{children}</main>
      </div>
    </div>
  );
}
