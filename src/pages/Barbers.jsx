import { useEffect, useState } from "react";

export default function Barbers() {
  const [barbers, setBarbers] = useState(() => {
    const saved = localStorage.getItem("barbers");
    return saved ? JSON.parse(saved) : [];
  });

  const [name, setName] = useState("");

  useEffect(() => {
    localStorage.setItem("barbers", JSON.stringify(barbers));
  }, [barbers]);

  const addBarber = () => {
    if (!name.trim()) return;

    setBarbers([
      ...barbers,
      {
        id: Date.now(),
        name,
      },
    ]);

    setName("");
  };

  const deleteBarber = (id) => {
    setBarbers(barbers.filter((b) => b.id !== id));
  };

  return (
    <div style={{ color: "white", maxWidth: "700px" }}>
      <h1 style={{ marginBottom: "20px" }}>Barbers</h1>

      <div style={{ display: "grid", gap: "10px", marginBottom: "20px" }}>
        <input
          placeholder="Barber name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={inputStyle}
        />

        <button onClick={addBarber} style={buttonStyle}>
          Add Barber
        </button>
      </div>

      <div style={{ display: "grid", gap: "10px" }}>
        {barbers.map((barber) => (
          <div key={barber.id} style={cardStyle}>
            <span>{barber.name}</span>

            <button
              onClick={() => deleteBarber(barber.id)}
              style={deleteStyle}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const inputStyle = {
  padding: "12px",
  borderRadius: "10px",
  border: "1px solid #2a2a2a",
  background: "#111113",
  color: "white",
};

const buttonStyle = {
  padding: "12px",
  border: "none",
  borderRadius: "10px",
  background: "#3b82f6",
  color: "white",
  cursor: "pointer",
};

const cardStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "14px",
  borderRadius: "10px",
  background: "#111113",
  border: "1px solid #27272a",
};

const deleteStyle = {
  padding: "6px 10px",
  border: "none",
  borderRadius: "8px",
  background: "#ef4444",
  color: "white",
  cursor: "pointer",
};