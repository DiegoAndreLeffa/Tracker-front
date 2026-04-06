/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, Loader2, Sparkles } from "lucide-react";

import { api } from "@/src/lib/api";
import { useAuthStore } from "@/src/store/useAuthStore";

export default function RegisterPage() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      // Bate na API real de Registro do nosso NestJS
      const response = await api.post("/auth/register", { email, password });

      const { access_token, user } = response.data;

      // Salva o token no Zustand e LocalStorage
      login(access_token, user);

      // Manda direto pro Setup para vincular a conta da Riot
      router.push("/setup");
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          "Erro ao criar conta. O e-mail já pode estar em uso.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-background flex font-sans selection:bg-primary selection:text-white">
      {/* Lado Esquerdo - Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20"></div>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, rgba(232, 72, 240, 0.1) 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        ></div>

        <div className="relative z-10 flex flex-col justify-center px-16 space-y-8">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-primary to-secondary p-3 rounded-2xl shadow-neon-pink">
              <Sparkles className="w-8 h-8 text-background" />
            </div>
            <span className="text-3xl font-black italic tracking-widest uppercase bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              LoLTracker
            </span>
          </div>

          <div className="space-y-4">
            <h1 className="text-5xl font-black leading-tight text-foreground uppercase tracking-wide">
              Comece sua jornada
              <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mt-2">
                Rumo ao Topo
              </span>
            </h1>
            <p className="text-muted-foreground text-lg font-medium max-w-md">
              Crie sua conta e tenha acesso ao melhor coach de IA para League of
              Legends.
            </p>
          </div>

          <div className="space-y-4 pt-4">
            <div className="flex items-center space-x-3 text-foreground font-medium">
              <div className="w-2 h-2 rounded-full bg-primary shadow-neon-pink"></div>
              <span>Análise completa de partidas</span>
            </div>
            <div className="flex items-center space-x-3 text-foreground font-medium">
              <div className="w-2 h-2 rounded-full bg-secondary shadow-neon-purple"></div>
              <span>Dicas personalizadas por IA</span>
            </div>
            <div className="flex items-center space-x-3 text-foreground font-medium">
              <div className="w-2 h-2 rounded-full bg-primary shadow-neon-pink"></div>
              <span>Sistema de gamificação</span>
            </div>
          </div>
        </div>
      </div>

      {/* Lado Direito - Register Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 relative">
        {/* Glow Effects Mobile */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none lg:hidden">
          <div className="absolute top-1/4 -left-48 w-96 h-96 bg-primary opacity-20 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-secondary opacity-20 rounded-full blur-[120px]"></div>
        </div>

        <div className="relative w-full max-w-md">
          {/* Header Mobile */}
          <div className="lg:hidden flex items-center justify-center space-x-2 mb-8">
            <div className="bg-gradient-to-br from-primary to-secondary p-2 rounded-xl shadow-neon-pink">
              <Sparkles className="w-6 h-6 text-background" />
            </div>
            <span className="text-2xl font-black italic tracking-widest uppercase bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              LoLTracker
            </span>
          </div>

          <div className="bg-card border border-secondary/30 rounded-3xl p-8 space-y-6 shadow-2xl relative">
            <div className="space-y-2">
              <h2 className="text-3xl font-black tracking-wider uppercase text-foreground">
                CADASTRO
              </h2>
              <p className="text-muted-foreground font-medium">
                Crie sua conta gratuita
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Input */}
              <div className="space-y-2">
                <label className="block text-foreground text-sm font-bold tracking-wider uppercase">
                  Email
                </label>
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl opacity-0 group-focus-within:opacity-100 blur transition-opacity"></div>
                  <div className="relative flex items-center">
                    <Mail className="absolute left-4 w-5 h-5 text-primary" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="seu@email.com"
                      className="w-full bg-background border border-secondary/30 rounded-2xl pl-12 pr-4 py-4 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors shadow-inner"
                      disabled={isLoading}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <label className="block text-foreground text-sm font-bold tracking-wider uppercase">
                  Senha
                </label>
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl opacity-0 group-focus-within:opacity-100 blur transition-opacity"></div>
                  <div className="relative flex items-center">
                    <Lock className="absolute left-4 w-5 h-5 text-primary" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      minLength={6}
                      className="w-full bg-background border border-secondary/30 rounded-2xl pl-12 pr-4 py-4 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors shadow-inner"
                      disabled={isLoading}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-destructive/10 border border-destructive/30 rounded-2xl p-4 text-center animate-in fade-in zoom-in-95">
                  <p className="text-destructive text-sm font-bold">{error}</p>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={
                  isLoading || !email || !password || password.length < 6
                }
                className="relative w-full group overflow-hidden rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed transition-transform active:scale-95 mt-4"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-50 blur-md group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative bg-gradient-to-r from-primary to-secondary px-6 py-4 flex items-center justify-center space-x-2">
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 text-background animate-spin" />
                      <span className="font-black uppercase tracking-wider text-background">
                        CRIANDO CONTA...
                      </span>
                    </>
                  ) : (
                    <span className="font-black uppercase tracking-wider text-background">
                      CRIAR CONTA
                    </span>
                  )}
                </div>
              </button>
            </form>

            {/* Login Link */}
            <div className="pt-6 border-t border-primary/20 text-center">
              <p className="text-muted-foreground text-sm font-medium">
                Já tem uma conta?{" "}
                <Link
                  href="/login"
                  className="text-primary font-bold hover:text-secondary transition-colors"
                >
                  Fazer login
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
