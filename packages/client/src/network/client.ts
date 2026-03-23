import * as Colyseus from "colyseus.js";

const GAME_SERVER_URL = "ws://localhost:2567";

let client: Colyseus.Client;

export function getClient(): Colyseus.Client {
  if (!client) {
    client = new Colyseus.Client(GAME_SERVER_URL);
  }
  return client;
}

export async function joinBattle(playerName: string, pets: unknown[]) {
  const room = await getClient().joinOrCreate("battle", {
    name: playerName,
    pets,
  });
  return room;
}
