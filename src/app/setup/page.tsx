/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Gamepad2, User, Hash, Loader2, CheckCircle2 } from "lucide-react";

import { api } from "@/src/lib/api";
import { useAuthStore } from "@/src/store/useAuthStore";

export default function SetupPage() {
  const router = useRouter();
  const setRiotAccount = useAuthStore((state) => state.setRiotAccount);

  const [gameName, setGameName] = useState("");
  const [tagline, setTagline] = useState("BR1");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const response = await api.post("/riot/link", {
        gameName,
        tagLine: tagline,
      });

      setRiotAccount(response.data.user.riotAccount);
      setIsSuccess(true);

      setTimeout(() => {
        router.push("/dashboard");
      }, 2000);
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          "Invocador não encontrado na Riot Games. Verifique o Nick e a Tag.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-solo-bg flex items-center justify-center p-4 relative overflow-hidden font-sans selection:bg-solo-neonPurple selection:text-white">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-solo-neonPink opacity-20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-solo-neonPurple opacity-20 rounded-full blur-[120px]"></div>
      </div>

      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, rgba(232, 72, 240, 0.4) 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      ></div>

      <div className="relative w-full max-w-md z-10">
        <div className="relative bg-solo-card border border-solo-neonPurple/30 rounded-3xl p-8 shadow-2xl backdrop-blur-sm">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-solo-gradient opacity-50 blur-md rounded-2xl"></div>
              <div className="relative bg-solo-gradient p-4 rounded-2xl shadow-neon-purple">
                <Gamepad2 className="w-10 h-10 text-solo-bg" />
              </div>
            </div>
          </div>

          {/* Title */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-black italic tracking-widest uppercase mb-2 bg-solo-gradient bg-clip-text text-transparent">
              Vincular Conta
            </h1>
            <p className="text-solo-textDark font-medium text-sm">
              Conecte sua conta da Riot para começarmos a análise.
            </p>
          </div>

          {isSuccess ? (
            <div className="flex flex-col items-center justify-center py-8 space-y-4 animate-in zoom-in-95 duration-500">
              <div className="relative">
                <div className="absolute inset-0 bg-emerald-400 opacity-50 blur-lg rounded-full"></div>
                <CheckCircle2 className="relative w-20 h-20 text-emerald-400 drop-shadow-lg" />
              </div>
              <p className="text-white font-bold text-lg text-center mt-4">
                Conta vinculada com sucesso!
              </p>
              <p className="text-solo-textDark text-sm text-center">
                Iniciando o sistema...
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="block text-solo-textLight text-xs font-bold tracking-wider uppercase">
                  Nick (Game Name)
                </label>
                <div className="relative group">
                  <div className="absolute inset-0 bg-linear-to-r from-solo-neonPink/20 to-solo-neonPurple/20 rounded-2xl opacity-0 group-focus-within:opacity-100 blur transition-opacity duration-300"></div>
                  <div className="relative flex items-center">
                    <User className="absolute left-4 w-5 h-5 text-solo-neonPurple" />
                    <input
                      type="text"
                      value={gameName}
                      onChange={(e) => setGameName(e.target.value)}
                      placeholder="Ex: Faker"
                      className="w-full bg-[#151226] border border-solo-neonPurple/30 rounded-2xl pl-12 pr-4 py-4 text-solo-textLight placeholder:text-solo-textDark/50 focus:outline-none focus:border-solo-neonPink transition-colors shadow-inner"
                      disabled={isLoading}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-solo-textLight text-xs font-bold tracking-wider uppercase">
                  Tagline (Servidor)
                </label>
                <div className="relative group">
                  <div className="absolute inset-0 bg-linear-to-r from-solo-neonPink/20 to-solo-neonPurple/20 rounded-2xl opacity-0 group-focus-within:opacity-100 blur transition-opacity duration-300"></div>
                  <div className="relative flex items-center">
                    <Hash className="absolute left-4 w-5 h-5 text-solo-neonPurple" />
                    <input
                      type="text"
                      value={tagline}
                      onChange={(e) => setTagline(e.target.value)}
                      placeholder="Ex: BR1"
                      className="w-full bg-[#151226] border border-solo-neonPurple/30 rounded-2xl pl-12 pr-4 py-4 text-solo-textLight placeholder:text-solo-textDark/50 focus:outline-none focus:border-solo-neonPink transition-colors shadow-inner uppercase"
                      disabled={isLoading}
                      required
                    />
                  </div>
                </div>
              </div>

              {error && (
                <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-4 text-center animate-in fade-in zoom-in-95">
                  <p className="text-red-400 text-sm font-bold">{error}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading || !gameName || !tagline}
                className="relative w-full group overflow-hidden rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed transition-transform active:scale-95"
              >
                <div className="absolute inset-0 bg-solo-gradient opacity-50 blur-md group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative bg-solo-gradient px-6 py-4 flex items-center justify-center space-x-2">
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 text-solo-bg animate-spin" />
                      <span className="font-black uppercase tracking-wider text-solo-bg">
                        BUSCANDO NA RIOT...
                      </span>
                    </>
                  ) : (
                    <span className="font-black uppercase tracking-wider text-solo-bg">
                      VINCULAR CONTA
                    </span>
                  )}
                </div>
              </button>
            </form>
          )}

          {!isSuccess && (
            <div className="mt-8 pt-6 border-t border-solo-neonPurple/20">
              <p className="text-solo-textDark text-xs text-center font-medium">
                Seu Nick e Tag podem ser encontrados passando o mouse sobre o
                seu perfil no cliente do League of Legends.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
