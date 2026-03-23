import { Element } from "../types/battle";

/** 元素克制表：key 克制 value 中的元素 */
export const ELEMENT_ADVANTAGE: Record<Element, Element[]> = {
  fire: ["wind", "earth"],
  water: ["fire"],
  earth: ["water"],
  wind: ["earth"],
  light: ["dark"],
  dark: ["light"],
  normal: [],
};

/** 克制加成倍率 */
export const ADVANTAGE_MULTIPLIER = 1.5;

/** 被克制减伤倍率 */
export const DISADVANTAGE_MULTIPLIER = 0.75;

/** 暴击倍率 */
export const CRIT_MULTIPLIER = 1.8;

/** 暴击基础概率 */
export const CRIT_BASE_RATE = 0.1;

/** 每回合选择时间（秒） */
export const TURN_TIMEOUT = 30;

/** 最大队伍宠物数 */
export const MAX_TEAM_SIZE = 3;
