import { useEffect, useState } from "react";

export default function Services() {
  const [services, setServices] = useState(() => {
    const saved = localStorage.getItem("services");
    return saved ? JSON.parse(saved) : [];
  });

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [duration, setDuration] = useState("");

  useEffect(() => {
    localStorage.setItem("services", JSON.stringify(services));
  }, [services]);

  const addService = () => {
    if (!name || !price || !duration) return;

    setServices([
      ...services,
      {
        id: Date.now(),
        name,
        price,
        duration
      }
    ]);

    setName("");
    setPrice("");
    setDuration("");
  };

  const deleteService = (id) => {
    setServices(services.filter(s => s.id !== id));
  };

  return (
    <div style={{ color: "white" }}>
      <h1 style={{ fontSize: "24px", marginBottom: "20px" }}>
        Services
      </h1>

      {/* FORM */}
      <div style={{ display: "grid", gap: "10px", maxWidth: "400px", marginBottom: "20px" }}>

        <input
          placeholder="Service name (Fade, Beard...)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={inputStyle}
        />

        <input
          placeholder="Price (€)"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={inputStyle}
        />

        <input
          placeholder="Duration (min)"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          style={inputStyle}
        />

        <button onClick={addService} style={buttonStyle}>
          Add Service
        </button>
      </div>

      {/* LIST */}
      <div style={{ display: "grid", gap: "10px" }}>
        {services.map((s) => (
          <div key={s.id} style={cardStyle}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              
              <div>
                <strong>{s.name}</strong>
                <div style={{ color: "#a1a1aa" }}>
                  €{s.price} • {s.duration} min
                </div>
              </div>

              <button onClick={() => deleteService(s.id)} style={deleteStyle}>
                Delete
              </button>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const inputStyle = {
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #333",
  background: "#18181b",
  color: "white"
};

const buttonStyle = {
  padding: "10px",
  borderRadius: "8px",
  border: "none",
  background: "#3b82f6",
  color: "white",
  cursor: "pointer"
};

const cardStyle = {
  padding: "12px",
  borderRadius: "10px",
  background: "#18181b",
  border: "1px solid #27272a"
};

const deleteStyle = {
  background: "#ef4444",
  border: "none",
  color: "white",
  padding: "6px 10px",
  borderRadius: "6px",
  cursor: "pointer"
};