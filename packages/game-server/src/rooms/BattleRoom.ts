import { Room, Client } from "colyseus";
import { BattleState, PlayerSchema, PetSchema } from "../schemas/BattleState";
import { TURN_TIMEOUT } from "shared";

interface JoinOptions {
  name: string;
  pets: Array<{
    templateId: string;
    nickname: string;
    hp: number;
    mp: number;
    attack: number;
    defense: number;
    speed: number;
    level: number;
  }>;
}

interface SkillAction {
  skillId: string;
  targetIndex: number;
}

export class BattleRoom extends Room<BattleState> {
  maxClients = 2;
  private turnTimer: ReturnType<typeof setTimeout> | null = null;
  private pendingActions = new Map<string, SkillAction>();

  onCreate() {
    this.setState(new BattleState());

    this.onMessage("select_skill", (client, data: SkillAction) => {
      if (this.state.phase !== "selecting") return;

      const player = this.state.players.get(client.sessionId);
      if (!player || player.actionSubmitted) return;

      this.pendingActions.set(client.sessionId, data);
      player.actionSubmitted = true;

      // 双方都提交了，处理回合
      if (this.allActionsSubmitted()) {
        this.resolveTurn();
      }
    });

    this.onMessage("defend", (client) => {
      if (this.state.phase !== "selecting") return;

      const player = this.state.players.get(client.sessionId);
      if (!player || player.actionSubmitted) return;

      this.pendingActions.set(client.sessionId, { skillId: "defend", targetIndex: -1 });
      player.actionSubmitted = true;

      if (this.allActionsSubmitted()) {
        this.resolveTurn();
      }
    });
  }

  onJoin(client: Client, options: JoinOptions) {
    const player = new PlayerSchema();
    player.id = client.sessionId;
    player.name = options.name || "Player";

    // 初始化宠物
    if (options.pets) {
      for (const petData of options.pets) {
        const pet = new PetSchema();
        pet.ownerId = client.sessionId;
        pet.templateId = petData.templateId;
        pet.nickname = petData.nickname;
        pet.hp = petData.hp;
        pet.maxHp = petData.hp;
        pet.mp = petData.mp;
        pet.maxMp = petData.mp;
        pet.attack = petData.attack;
        pet.defense = petData.defense;
        pet.speed = petData.speed;
        pet.level = petData.level;
        player.pets.push(pet);
      }
    }

    this.state.players.set(client.sessionId, player);

    // 满 2 人开始战斗
    if (this.state.players.size === 2) {
      this.startBattle();
    }
  }

  onLeave(client: Client) {
    const remaining = Array.from(this.state.players.keys()).find(
      (id) => id !== client.sessionId
    );
    if (remaining && this.state.phase !== "result") {
      this.state.winnerId = remaining;
      this.state.phase = "result";
      this.broadcast("battle_end", { winnerId: remaining, reason: "opponent_left" });
    }
    this.state.players.delete(client.sessionId);
  }

  private startBattle() {
    this.state.phase = "selecting";
    this.state.currentTurn = 1;
    this.startTurnTimer();
    this.broadcast("battle_start", {});
  }

  private startTurnTimer() {
    this.state.turnDeadline = Date.now() + TURN_TIMEOUT * 1000;

    if (this.turnTimer) clearTimeout(this.turnTimer);
    this.turnTimer = setTimeout(() => {
      // 超时 → 未提交的玩家自动防御
      this.state.players.forEach((player, sessionId) => {
        if (!player.actionSubmitted) {
          this.pendingActions.set(sessionId, { skillId: "defend", targetIndex: -1 });
          player.actionSubmitted = true;
        }
      });
      this.resolveTurn();
    }, TURN_TIMEOUT * 1000);
  }

  private allActionsSubmitted(): boolean {
    let allSubmitted = true;
    this.state.players.forEach((player) => {
      if (!player.actionSubmitted) allSubmitted = false;
    });
    return allSubmitted;
  }

  private resolveTurn() {
    if (this.turnTimer) clearTimeout(this.turnTimer);
    this.state.phase = "animating";

    // TODO: 根据 speed 排序，执行战斗逻辑，调用 shared/formulas/damage
    const results = { turn: this.state.currentTurn, actions: Array.from(this.pendingActions.entries()) };
    this.broadcast("turn_result", results);

    // 检查胜负
    // TODO: 实现胜负判定

    // 进入下一回合
    setTimeout(() => {
      this.pendingActions.clear();
      this.state.players.forEach((player) => {
        player.actionSubmitted = false;
      });
      this.state.currentTurn++;
      this.state.phase = "selecting";
      this.startTurnTimer();
    }, 2000); // 2 秒播放动画
  }

  onDispose() {
    if (this.turnTimer) clearTimeout(this.turnTimer);
  }
}
