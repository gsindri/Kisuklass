
export interface Stats {
  Feral: number;
  Cunning: number;
  Speed: number;
  Charm: number;
  Tech: number;
}

export interface Character {
  id: string;
  name: string;
  class: string;
  bio: string;
  stats: Stats;
  avatar: string;
  inventory: string[];
}

export interface Mission {
  id: string;
  name: string;
  description: string;
  riskLevel: 'Low' | 'Medium' | 'High' | 'Extreme';
  coordinates: { top: string; left: string }; // CSS positioning
  requiredStats: Partial<Stats>;
}

export type ViewState = 'MENU' | 'MAP' | 'VIDEO' | 'GALLERY';
