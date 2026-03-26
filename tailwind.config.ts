import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Cores baseadas na sua referência "Solo Leveling"
        solo: {
          bg: "#0b0914", // Fundo escuro profundo
          card: "#151226", // Fundo dos cards
          cardHover: "#1c1836",
          neonPink: "#e848f0", // O rosa neon brilhante
          neonPurple: "#913bfa", // O roxo neon
          textDark: "#6b6687", // Texto secundário acinzentado
          textLight: "#e2def2", // Texto principal claro
        }
      },
      boxShadow: {
        // Efeito de brilho neon para os botões e barras
        'neon-pink': '0 0 10px rgba(232, 72, 240, 0.5), 0 0 20px rgba(232, 72, 240, 0.3)',
        'neon-purple': '0 0 10px rgba(145, 59, 250, 0.5), 0 0 20px rgba(145, 59, 250, 0.3)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        // Gradiente rosa para roxo
        'solo-gradient': 'linear-gradient(to right, #e848f0, #913bfa)',
      }
    },
  },
  plugins: [],
};
export default config;