import { Element } from "../types/battle";
import {
  ELEMENT_ADVANTAGE,
  ADVANTAGE_MULTIPLIER,
  DISADVANTAGE_MULTIPLIER,
  CRIT_MULTIPLIER,
  CRIT_BASE_RATE,
} from "../constants/elements";

export interface DamageInput {
  attackerAttack: number;
  defenderDefense: number;
  skillPower: number;
  attackerLevel: number;
  attackerElement: Element;
  defenderElement: Element;
}

export interface DamageOutput {
  damage: number;
  isCrit: boolean;
  isAdvantage: boolean;
}

/** 计算伤害（前后端共用） */
export function calculateDamage(input: DamageInput, rng: () => number = Math.random): DamageOutput {
  const { attackerAttack, defenderDefense, skillPower, attackerLevel, attackerElement, defenderElement } = input;

  // 基础伤害公式
  let base = ((2 * attackerLevel / 5 + 2) * skillPower * attackerAttack / defenderDefense) / 50 + 2;

  // 元素克制
  const isAdvantage = ELEMENT_ADVANTAGE[attackerElement]?.includes(defenderElement) ?? false;
  const isDisadvantage = ELEMENT_ADVANTAGE[defenderElement]?.includes(attackerElement) ?? false;

  if (isAdvantage) base *= ADVANTAGE_MULTIPLIER;
  if (isDisadvantage) base *= DISADVANTAGE_MULTIPLIER;

  // 暴击判定
  const isCrit = rng() < CRIT_BASE_RATE;
  if (isCrit) base *= CRIT_MULTIPLIER;

  // 随机浮动 ±10%
  base *= 0.9 + rng() * 0.2;

  const damage = Math.max(1, Math.floor(base));
  return { damage, isCrit, isAdvantage };
}
