/** 宠物属性 */
export interface PetStats {
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  attack: number;
  defense: number;
  speed: number;
  level: number;
}

/** 技能定义 */
export interface Skill {
  id: string;
  name: string;
  mpCost: number;
  power: number;
  element: Element;
  target: "single" | "all";
}

/** 元素类型 */
export type Element = "fire" | "water" | "earth" | "wind" | "light" | "dark" | "normal";

/** 战斗中的宠物 */
export interface BattlePet {
  ownerId: string;
  templateId: string;
  nickname: string;
  stats: PetStats;
  skills: Skill[];
}

/** 回合操作 */
export interface TurnAction {
  playerId: string;
  type: "skill" | "item" | "defend" | "flee";
  skillId?: string;
  itemId?: string;
  targetIndex?: number;
}

/** 回合结果 */
export interface TurnResult {
  actions: TurnAction[];
  damages: { targetId: string; amount: number; isCrit: boolean }[];
  defeated: string[];
  winner?: string;
}

/** 房间状态阶段 */
export type BattlePhase = "waiting" | "selecting" | "animating" | "result";
