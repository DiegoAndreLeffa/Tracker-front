
export interface RiotAccount {
  puuid: string;
  gameName: string;
  tagLine: string;
  profileIconId: number;
  summonerLevel: number;
}

export interface User {
  id: string;
  email: string;
  plan: 'FREE' | 'PREMIUM';
  riotAccount?: RiotAccount;
  systemLevel: number;
  systemXp: number;
}

export type InsightType = 'POSITIVE' | 'NEGATIVE' | 'WARNING' | 'CRITICAL' | 'COACHING';

export interface Insight {
  type: InsightType;
  title: string;
  description: string;
}

export interface MatchAnalysis {
  _id: string;
  userId: string;
  matchId: string;
  championName: string;
  win: boolean;
  metrics: {
    kills: number;
    deaths: number;
    assists: number;
    csPerMin: number;
    visionScore: number;
    killParticipation: number;
    damagePerMinute: number;
    objectiveDamage: number;
    matchup: {
      opponentChampion: string | null;
      goldDiff: number;
      csDiff: number;
      soloKills: number;
    };
    team: {
      totalKills: number;
      totalDeaths: number;
      totalGold: number;
      totalDamage: number;
      isWin: boolean;
    };
  };
  insights: Insight[];
  createdAt: string;
}