import { Server } from "colyseus";
import { createServer } from "http";
import { BattleRoom } from "./rooms/BattleRoom";

const port = Number(process.env.GAME_PORT) || 2567;
const httpServer = createServer();
const gameServer = new Server({ server: httpServer });

gameServer.define("battle", BattleRoom);

httpServer.listen(port, () => {
  console.log(`🎮 Game server listening on port ${port}`);
});
