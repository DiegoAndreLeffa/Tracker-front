import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 text-white p-24">
      <h1 className="text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
        LoL Performance Tracker
      </h1>
      <p className="text-xl text-zinc-400 mb-10 max-w-2xl text-center">
        Pare de adivinhar o motivo das suas derrotas. Nossa IA analisa suas
        partidas e te dá o caminho exato para subir de elo.
      </p>

      <div className="flex gap-4">
        <Link
          href="/login"
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-colors"
        >
          Entrar
        </Link>
        <Link
          href="/register"
          className="px-6 py-3 bg-zinc-800 hover:bg-zinc-700 rounded-lg font-semibold transition-colors"
        >
          Criar Conta
        </Link>
      </div>
    </main>
  );
}
