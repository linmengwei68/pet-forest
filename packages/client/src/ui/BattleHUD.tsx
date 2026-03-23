import React from "react";

export function BattleHUD() {
  return (
    <div style={{
      position: "absolute",
      bottom: 20,
      left: "50%",
      transform: "translateX(-50%)",
      display: "flex",
      gap: 12,
    }}>
      <button style={btnStyle}>⚔️ 攻击</button>
      <button style={btnStyle}>🛡️ 防御</button>
      <button style={btnStyle}>🎒 道具</button>
      <button style={btnStyle}>🔄 换宠</button>
    </div>
  );
}

const btnStyle: React.CSSProperties = {
  padding: "12px 24px",
  fontSize: 16,
  borderRadius: 8,
  border: "2px solid #fff",
  background: "rgba(0,0,0,0.6)",
  color: "#fff",
  cursor: "pointer",
};
