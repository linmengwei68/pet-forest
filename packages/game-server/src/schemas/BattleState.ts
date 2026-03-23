import { Schema, type, ArraySchema, MapSchema } from "@colyseus/schema";

export class PetSchema extends Schema {
  @type("string") ownerId: string = "";
  @type("string") templateId: string = "";
  @type("string") nickname: string = "";
  @type("number") hp: number = 0;
  @type("number") maxHp: number = 0;
  @type("number") mp: number = 0;
  @type("number") maxMp: number = 0;
  @type("number") attack: number = 0;
  @type("number") defense: number = 0;
  @type("number") speed: number = 0;
  @type("number") level: number = 1;
}

export class PlayerSchema extends Schema {
  @type("string") id: string = "";
  @type("string") name: string = "";
  @type("boolean") ready: boolean = false;
  @type("boolean") actionSubmitted: boolean = false;
  @type([PetSchema]) pets = new ArraySchema<PetSchema>();
  @type("number") activePetIndex: number = 0;
}

export class BattleState extends Schema {
  @type("string") phase: string = "waiting"; // waiting | selecting | animating | result
  @type("number") currentTurn: number = 0;
  @type("number") turnDeadline: number = 0;
  @type({ map: PlayerSchema }) players = new MapSchema<PlayerSchema>();
  @type("string") winnerId: string = "";
}
