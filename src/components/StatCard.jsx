import { useState } from "react";

export default function StatCard({ title, value }) {
  const [hover, setHover] = useState(false);

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: "linear-gradient(180deg, #111113, #0c0c0f)",
        border: hover ? "1px solid #3f3f46" : "1px solid #27272a",
        borderRadius: "14px",
        padding: "16px",
        transition: "all 0.2s ease",
        transform: hover ? "translateY(-3px)" : "translateY(0px)",
        cursor: "default"
      }}
    >
      <div style={{ color: "#a1a1aa", fontSize: "13px" }}>
        {title}
      </div>

      <div
        style={{
          fontSize: "22px",
          fontWeight: "600",
          marginTop: "6px",
          letterSpacing: "-0.5px",
          color: "white"
        }}
      >
        {value}
      </div>
    </div>
  );
}