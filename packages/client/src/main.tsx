import React, { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { GameEngine } from "./engine/GameEngine";
import { BattleHUD } from "./ui/BattleHUD";

function App() {
  useEffect(() => {
    const canvas = document.getElementById("game-canvas") as HTMLCanvasElement;
    const engine = new GameEngine(canvas);
    return () => engine.dispose();
  }, []);

  return <BattleHUD />;
}

const uiRoot = document.getElementById("ui-root")!;
createRoot(uiRoot).render(<App />);
