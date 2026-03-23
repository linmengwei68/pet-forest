export interface User {
  id: string;
  username: string;
  steamId?: string;
  level: number;
  gold: number;
  diamond: number;
}

export interface Pet {
  id: string;
  ownerId: string;
  templateId: string;
  nickname: string;
  level: number;
  exp: number;
  stats: {
    hp: number;
    mp: number;
    attack: number;
    defense: number;
    speed: number;
  };
  skillIds: string[];
}

export interface InventoryItem {
  id: string;
  templateId: string;
  quantity: number;
}
